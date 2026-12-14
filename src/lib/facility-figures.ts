/**
 * Machine counts for the openers of the Products pages, read from the facilities tables so they always
 * agree with the Facilities pages. One figure per process a category is made with.
 */
import { getEntry } from 'astro:content';
import type { Lang } from '../i18n';

/** Same shape as Opener's Figure (a .ts file cannot import types from an .astro file under plain tsc). */
type Figure = { value: string; label: string };

export type Process = 'stamping' | 'forming' | 'welding' | 'tapping' | 'tooling';

export async function getProcessFigures(lang: Lang): Promise<Record<Process, Figure>> {
  const facilities = await getEntry('facilities', 'facilities');
  if (!facilities) throw new Error('src/content/singletons/facilities.yaml is missing');
  const f = facilities.data;
  const id = lang === 'id';
  const count = (key: string) => f.production.find((r) => r.key === key)?.count ?? 0;
  const tons = f.stamping.map((r) => r.tons);
  const range = `${Math.min(...tons)}–${Math.max(...tons)}`;
  const robots = f.welding.filter((r) => /robot/i.test(r.name.en)).reduce((n, r) => n + r.count, 0);
  const workshop = f.workshop.reduce((n, r) => n + r.count, 0);
  return {
    stamping: { value: String(count('stamping')), label: id ? `Press stamping, ${range} ton` : `Stamping presses, ${range} t` },
    forming: { value: String(count('forming')), label: id ? 'Mesin forming & CNC forming' : 'Forming & CNC forming machines' },
    welding: { value: String(count('welding')), label: id ? `Mesin las, ${robots} robot` : `Welders, ${robots} robots` },
    tapping: { value: String(count('tapping')), label: id ? 'Mesin tapping' : 'Tapping machines' },
    tooling: { value: String(workshop), label: id ? 'Mesin workshop dies' : 'Die workshop machines' },
  };
}
