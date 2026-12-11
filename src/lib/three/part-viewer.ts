/**
 * Lazy 3D viewer for the H6 part scene (PRD §8.6). Loaded with dynamic import() only.
 * It renders only when the rotation changes: there is no animation loop and no autoplay.
 */
import {
  ACESFilmicToneMapping,
  Box3,
  Group,
  MeshStandardMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
  type Mesh,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export type PartViewer = {
  setProgress(p: number): void;
  resize(): void;
  dispose(): void;
};

export async function createPartViewer(canvas: HTMLCanvasElement, url: string): Promise<PartViewer> {
  // Phones: cap the pixel ratio at 1.5 (a DPR-3 screen would shade 4× the pixels for no visible gain).
  // Antialiasing only where pixels are big enough for jaggies to show.
  const touch = window.matchMedia('(pointer: coarse)').matches;
  const dpr = Math.min(window.devicePixelRatio || 1, touch ? 1.5 : 2);
  const renderer = new WebGLRenderer({ canvas, antialias: dpr < 2, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envMap;
  pmrem.dispose();

  const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(url);

  // The STEP export has no colours: steel is set here. MeshStandardMaterial is
  // much cheaper per pixel than MeshPhysicalMaterial and looks the same on bare metal.
  const steel = new MeshStandardMaterial({ color: 0xc8ccd0, metalness: 1, roughness: 0.34 });
  gltf.scene.traverse((o) => {
    if ((o as Mesh).isMesh) (o as Mesh).material = steel;
  });

  const box = new Box3().setFromObject(gltf.scene);
  const size = box.getSize(new Vector3());
  gltf.scene.position.sub(box.getCenter(new Vector3()));
  // The part is a flat bar: long along X, thin along Z. `roll` flips it over about its long axis
  // (front face, then back face); `pivot` tilts it towards the camera and sways it a little.
  // Turning about the vertical axis instead would show the bar end-on, as a thin sliver.
  const roll = new Group();
  roll.add(gltf.scene);
  const pivot = new Group();
  pivot.add(roll);
  scene.add(pivot);

  const camera = new PerspectiveCamera(28, 1, 0.0005, 10);
  const radius = size.length() / 2;
  let progress = 0;
  let width = 0;
  let height = 0;

  // A flat part seen edge-on is a thin line, and any flip from face to back passes that view.
  // So the face and the back each get a long, slow tilt, and the flip between them is short and
  // steep (cubic in-out), in the middle of the stretch where the stage is held on screen
  // (progress 0.4–0.6 for a 150svh section). Near edge-on lasts about 1% of the scroll.
  const FLIP_AT = 0.46;
  const FLIP_LEN = 0.08;
  const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

  const render = () => {
    const t = Math.min(1, Math.max(0, (progress - FLIP_AT) / FLIP_LEN));
    const tilt = (progress - 0.5) * 0.5; // slow drift across the whole scene
    roll.rotation.x = -0.3 + tilt + easeInOut(t) * Math.PI;
    pivot.rotation.set(0.3, -0.5 + progress * 0.7, 0.1);
    renderer.render(scene, camera);
  };

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h || (w === width && h === height)) return;
    width = w;
    height = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const fit = radius / Math.sin((camera.fov * Math.PI) / 360);
    const dist = (camera.aspect < 1 ? fit / camera.aspect : fit) * 0.8; // the bounding sphere is loose for a flat part
    camera.position.set(0, 0, dist);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    render();
  };

  // Compile shaders off the main thread where supported, so the first frame does not stall the scroll.
  await renderer.compileAsync(scene, camera);
  resize();

  return {
    setProgress(p) {
      if (p === progress) return;
      progress = p;
      render();
    },
    resize,
    dispose() {
      steel.dispose();
      envMap.dispose();
      renderer.dispose();
    },
  };
}
