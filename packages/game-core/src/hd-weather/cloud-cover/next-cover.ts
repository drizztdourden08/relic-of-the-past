/* @layer bridge-wasm @kind logic */
import { landShare, showersNear } from '../showers';
import type { ShowerScene, ShowerStep } from '../showers';
import { FULL_CHANGE_MS, MOST_COVER } from './cloud-cover.constants';
import { openCover } from './open-cover';
import { showerCover } from './shower-cover';

const coverAt = (scene: ShowerScene, { now, chance, gapMs }: ShowerStep): number => showersNear({ now, chance, gapMs }).reduce((most, shower) => {
  const { cover, share } = showerCover(shower, now);
  return most + Math.max(0, cover - most) * share * landShare(scene, shower.number).gloom;
}, openCover(now));

const nextCover = (before: number | null, scene: ShowerScene, step: ShowerStep): number => {
  const wanted = coverAt(scene, step), most = (step.passed / FULL_CHANGE_MS) * MOST_COVER;
  return before === null ? wanted : before + Math.max(-most, Math.min(most, wanted - before));
};

export { nextCover };
