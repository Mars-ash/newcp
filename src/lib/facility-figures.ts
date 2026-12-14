/**
 * Machine counts for the openers of the Products pages, read from the facilities tables so they always
 * agree with the Facilities pages. One figure per process a category is made with.
 */
import { getEntry } from 'astro:content';

/** Same shape as Opener's Figure (a .ts file cannot import types from an .astro file under plain tsc). */
type Figure = { value: string; label: string };

export type Process = 'stamping' | 'forming' | 'welding' | 'tapping' | 'tooling';

export async function getProcessFigures(): Promise<Record<Process, Figure>> {
  const facilities = await getEntry('facilities', 'facilities');
  if (!facilities) throw new Error('src/content/singletons/facilities.yaml is missing');
  const f = facilities.data;
  const count = (key: string) => f.production.find((r) => r.key === key)?.count ?? 0;
  const tons = f.stamping.map((r) => r.tons);
  const range = `${Math.min(...tons)}–${Math.max(...tons)}`;
  const robots = f.welding.filter((r) => /robot/i.test(r.name)).reduce((n, r) => n + r.count, 0);
  const workshop = f.workshop.reduce((n, r) => n + r.count, 0);
  return {
    stamping: { value: String(count('stamping')), label: `Press stamping, ${range} ton` },
    forming: { value: String(count('forming')), label: 'Mesin forming & CNC forming' },
    welding: { value: String(count('welding')), label: `Mesin las, ${robots} robot` },
    tapping: { value: String(count('tapping')), label: 'Mesin tapping' },
    tooling: { value: String(workshop), label: 'Mesin workshop dies' },
  };
}
