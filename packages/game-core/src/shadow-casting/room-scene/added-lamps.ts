/* @layer bridge-wasm @kind logic */
import type { AddedLamp } from '@rotp/game-data';
import type { LightKind } from '../../shadow-casting-types';
import type { SceneLamp } from '../height-scene';

const addedLamps = (added: readonly AddedLamp[], kinds: readonly LightKind[]): SceneLamp[] => added.flatMap(({ kind: id, x, y }) => {
  const kind = kinds.find((known) => known.id === id);
  return kind ? [{ x, y, height: kind.height, radius: kind.reach, strength: kind.strength, color: kind.color, isFire: kind.isFire }] : [];
});

export { addedLamps };
