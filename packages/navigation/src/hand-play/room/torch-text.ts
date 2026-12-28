/* @layer bridge-wasm @kind logic */
import type { RoomFacts } from './room.type';
import { FRAMES_A_SECOND } from './room-tags.constants';

const torchText = ({ torches, torchFrames }: RoomFacts): string => {
  const places = torches.map(({ position: { x, y }, framesLeft }) => {
    const now = framesLeft > 0 ? `burns ${framesLeft} more frames` : 'out';
    return `${x},${y} (${now})`;
  });
  const seconds = (torchFrames / FRAMES_A_SECOND).toFixed(1);
  return `having four torches of the room burn at once, each for ${torchFrames} frames (${seconds} seconds) after it is lit: ${places.join(', ')}. It shuts when one goes out`;
};

export { torchText };
