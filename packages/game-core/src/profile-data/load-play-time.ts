/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { readJson } from '@drizztdourden08/brock-core';
import { listSessions } from './list-sessions';
import { profileDataPath } from './profile-data-path';

const loadPlayTime = async (files: FileStore, p: string): Promise<number> => {
  const kept = await readJson<{ ms?: unknown } | null>(files, profileDataPath(p, 'play-time'), null);
  if (typeof kept?.ms === 'number' && Number.isFinite(kept.ms)) return Math.max(0, kept.ms);
  const sessions = await listSessions(files, p);
  return sessions.reduce((total, { durationMs }) => total + durationMs, 0);
};

export { loadPlayTime };
