/* @layer bridge-wasm @kind logic */
import type { SpriteRefusal } from '@rotp/packs';
import { log } from '../../log-bus';

const logRefusals = (refusals: readonly SpriteRefusal[]): void => {
  refusals.forEach(({ packId, target, text }) => { log.app(`[SpritePacks] ${packId}, ${target}: ${text}`); });
};

export { logRefusals };
