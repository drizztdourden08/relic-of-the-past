/* @layer packages @kind logic */
import type { ModAccess } from '../manifest/mod-manifest.type';

const keysOfAccess = (access: ModAccess): string[] => {
  if (access.kind === 'game.rules') return access.hooks.map((hook) => `game.rules:${hook}`);
  return access.kind === 'net' ? access.hosts.map((host) => `net:${host}`) : [access.kind];
};

export { keysOfAccess };
