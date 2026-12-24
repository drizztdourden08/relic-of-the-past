/* @layer bridge-wasm @kind logic */
import { countPlayTime } from './count-play-time';
import { playClockState } from './play-clock-state';

const stopPlayClock = async (): Promise<void> => {
  const { current } = playClockState;
  if (!current) return;
  clearInterval(current.timer);
  playClockState.current = null;
  await countPlayTime(current);
};

export { stopPlayClock };
