/* @layer renderer-lib @kind logic */
import { wasmStreamFrame } from '@rotp/game-core';
import { msuTrackName } from '@rotp/game-data';
import type { StreamSlices } from '@rotp/stream-views';
import { isMsuSessionActive, msuChannelReport } from '@app/game/msu-session';

const packSong = (): string | null => {
  const report = isMsuSessionActive() ? msuChannelReport('music') : null;
  return report?.layers.find((candidate) => candidate.sounding)?.layerName ?? null;
};

const gameSong = (): string | null => {
  const song = wasmStreamFrame()?.song ?? 0;
  return song === 0 ? null : msuTrackName(song);
};

const readStreamMusic = (): StreamSlices['music'] => ({ title: packSong() ?? gameSong(), pack: null });

export { readStreamMusic };
