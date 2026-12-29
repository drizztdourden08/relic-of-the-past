/* @layer renderer-app @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { MIN_SECRET_LENGTH } from './log-secrets.constants';

const serverForms = (server: string | undefined): string[] => {
  if (!server) return [];
  const hostAndPort = server.replace(/^[a-z]+:\/\//i, '').replace(/\/.*$/, '');
  return [server, hostAndPort, hostAndPort.replace(/:\d+$/, '')];
};

const knownLogSecrets = (): string[] => {
  const config = useProfilesStore.getState().active?.randomizer;
  if (!config) return [];
  const all = [config.seed, config.slotName, config.password, ...serverForms(config.serverUrl), ...serverForms(config.fallbackServerUrl)];
  const kept = all.filter((value): value is string => typeof value === 'string' && value.trim().length >= MIN_SECRET_LENGTH);
  return [...new Set(kept)].sort((a, b) => b.length - a.length);
};

export { knownLogSecrets };
