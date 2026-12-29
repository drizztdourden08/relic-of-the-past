/* @layer shared-game @kind logic */
import type { MazeRaceSetting } from '../blocks/block-fields.type';
import type { MazeSettings } from '../maze';

const mazeSettingsOf = (values: MazeRaceSetting): MazeSettings | undefined => {
  const { way, length, loops, bushes, finds, clock, extra, item, again } = values;
  if (way === 'original') return undefined;
  return {
    length: length as MazeSettings['length'], loopPercent: loops, bushPercent: bushes, finds,
    fromWay: clock === 'way', extraSeconds: extra, onlyInTime: item === 'in-time', again,
  };
};

export { mazeSettingsOf };
