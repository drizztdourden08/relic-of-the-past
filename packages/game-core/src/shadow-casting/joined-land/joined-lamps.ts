/* @layer bridge-wasm @kind logic */
import type { LightScene, SceneLamp, ScenePiece } from '../height-scene';
import { MOST_LAMPS } from './joined-land.constants';

const joinedLamps = (pieces: readonly ScenePiece[], { width, height }: Pick<LightScene, 'width' | 'height'>): SceneLamp[] => {
  const farOf = ({ x, y }: SceneLamp): number => Math.hypot(x - width / 2, y - height / 2);
  const all = pieces.flatMap((piece) => piece.scene.lamps.map((lamp): SceneLamp => {
    const { x, y } = lamp, moved = { ...lamp, x: x + piece.left, y: y + piece.top, at: [x, y] as const };
    return lamp.top === undefined ? moved : { ...moved, top: lamp.top + piece.top };
  })).filter(({ x, y, radius }) => x > -radius && y > -radius && x < width + radius && y < height + radius);
  return all.length <= MOST_LAMPS ? all : all.sort((one, other) => farOf(one) - farOf(other)).slice(0, MOST_LAMPS);
};

export { joinedLamps };
