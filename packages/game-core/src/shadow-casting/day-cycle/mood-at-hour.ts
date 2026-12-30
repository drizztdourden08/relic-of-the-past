/* @layer bridge-wasm @kind logic */
import type { CyclePoint, ShadowMood } from '../../shadow-casting-types';
import { blendMoods } from './blend-moods';
import { HOURS } from './day-cycle.constants';
import { skyPlace } from './sky-place';

const moodAtHour = (moods: readonly ShadowMood[], cycle: readonly CyclePoint[], hour: number): ShadowMood | null => {
  const at = cycle.filter((point) => point.hour <= hour).length - 1;
  const from = cycle.at(at < 0 ? -1 : at), to = cycle[at + 1] ?? cycle[0];
  const early = moods.find(({ id }) => id === from?.mood), late = moods.find(({ id }) => id === to?.mood);
  if (!from || !to || !early || !late) return null;
  const length = (to.hour - from.hour + HOURS) % HOURS || HOURS;
  const mood = blendMoods(early, late, ((hour - from.hour + HOURS) % HOURS) / length);
  const { direction, elevation, share } = skyPlace(hour);
  return { ...mood, sun: { ...mood.sun, direction, elevation, strength: mood.sun.strength * share } };
};

export { moodAtHour };
