/* @layer renderer-lib @kind logic */
import { requireHostApi } from '@drizztdourden08/brock-react';
import { CURRENT_STATE_FORMAT, appendStamp, readSnapshotBytes, readStamp, stateStampState, STAMP_VERSION, UNKNOWN_APP_VERSION } from '@rotp/game-core';
import { log } from '../../log-bus';
import { runStamp } from '../run';

const appVersion = async (): Promise<string> => {
  stateStampState.cachedVersion ??= await Promise.resolve()
    .then(() => requireHostApi().getAppVersion())
    .catch(() => UNKNOWN_APP_VERSION);
  return stateStampState.cachedVersion;
};

const reportDriftOncePerSession = (produced: number | null): void => {
  if (stateStampState.driftReported) return;
  stateStampState.driftReported = true;
  log.error(
    `[SaveState] Layout drift: the core wrote ${produced} snapshot bytes, but this build `
    + `declares ${CURRENT_STATE_FORMAT.totalBytes} (format ${CURRENT_STATE_FORMAT.id}). `
    + 'Re-run the layout probe and add a KNOWN_FORMATS row before releasing.',
  );
};

const stampStateBuffer = async (data: ArrayBuffer): Promise<ArrayBuffer> => {
  const produced = readSnapshotBytes(data);
  if (produced !== CURRENT_STATE_FORMAT.totalBytes) reportDriftOncePerSession(produced);

  const { dialog, mods } = readStamp(data) ?? {};
  const run = runStamp();
  return appendStamp(data, {
    v: STAMP_VERSION,
    app: await appVersion(),
    formatId: CURRENT_STATE_FORMAT.id,
    at: Date.now(),
    ...(dialog ? { dialog } : {}),
    ...(run ? { run } : {}),
    ...(mods ? { mods } : {}),
  });
};

export { stampStateBuffer };
