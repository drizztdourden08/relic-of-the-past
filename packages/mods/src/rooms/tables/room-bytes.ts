/* @layer packages @kind logic */
import type { GameRoom } from './game-room.type';

const words = (list: readonly number[]): number[] => list.flatMap((word) => [word & 0xff, word >> 8]);

const roomBytes = ({ floor, layout, layers, doors }: GameRoom): { bytes: number[]; doorsAt: number } => {
  const [first = [], second = [], third = []] = layers;
  const before = [floor, layout, ...first.flat(), 0xff, 0xff, ...second.flat(), 0xff, 0xff, ...third.flat(), 0xf0, 0xff];
  return { bytes: [...before, ...words(doors), 0xff, 0xff], doorsAt: before.length };
};

export { roomBytes };
