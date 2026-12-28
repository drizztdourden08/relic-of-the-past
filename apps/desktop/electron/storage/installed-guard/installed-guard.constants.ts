/* @layer electron-main @kind constants */
import type { StoreKind } from '@rotp/hub-contracts';

const INSTALLED_ROOTS: Record<StoreKind, (name: string) => string> = {
  music: (name) => `msu/${name}`,
  language: (name) => `languages/${name}`,
  names: (name) => `names/${name}`,
  hud: (name) => `hud-packs/${name}`,
  sprites: (name) => `sprite-packs/${name}`,
  character: (name) => `link-sprites/${name}`,
};

const GUARDED_TOP = new Set(['msu', 'languages', 'names', 'hud-packs', 'sprite-packs', 'link-sprites']);

export { INSTALLED_ROOTS, GUARDED_TOP };
