/* @layer renderer-lib @kind logic */
import type { StreamSlices } from '@rotp/stream-views';
import { isMsuSessionActive, msuChannelReport } from '@app/game/msu-session';

const readStreamMusic = (): StreamSlices['music'] => {
  const report = isMsuSessionActive() ? msuChannelReport('music') : null;
  const layer = report?.layers.find((candidate) => candidate.sounding) ?? null;
  return { title: layer?.layerName ?? null, pack: null };
};

export { readStreamMusic };
