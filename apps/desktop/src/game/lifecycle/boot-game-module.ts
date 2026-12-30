/* @layer bridge-wasm @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { lifecycleState, restoreLostContext } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { log } from '../../log-bus';
import { LocalizedError } from '../../storage/localized-error';
import { coreConfigIni } from '../core-config-ini';
import { LINK_SPRITE_FILE } from '../port';
import { loadGlueScript } from '../wasm-warmup';
import { beginProof, proofFiles, tellUnsortedCalls } from '../race-proof';
import { gameCoreLog } from './game-core-log';
import { isGameModule } from './is-game-module';
import { rotpCore } from './rotp-core';

const bootGameModule = async (
  canvas: HTMLCanvasElement,
  assetData: Uint8Array,
  configIni: string | undefined,
  sramData: Uint8Array | null,
): Promise<EmscriptenModule | null> => {
  await loadGlueScript();
  await restoreLostContext(canvas);
  const linkSprite = lifecycleState.pendingLinkSprite;
  log.wasm(`Writing assets to virtual FS (${(assetData.byteLength / 1024).toFixed(0)} KB)`);
  const config = coreConfigIni(configIni);
  const extraFiles = { ...(linkSprite ? { [LINK_SPRITE_FILE]: linkSprite } : {}), ...proofFiles() };
  await rotpCore.start({
    assets: assetData,
    canvas,
    config,
    sram: sramData,
    extraFiles,
    log: gameCoreLog,
  });
  lifecycleState.pendingLinkSprite = null;
  const { status, error } = rotpCore.state();
  if (status === 'idle') return null;
  const mod = rotpCore.module();
  if (status !== 'running' || !isGameModule(mod)) throw error ? new Error(error) : new LocalizedError(msg('views-game-layer:crash.coreNotStarted'));
  if (import.meta.env.DEV) tellUnsortedCalls(mod);
  beginProof({ module: mod, assets: assetData, config, save: sramData, files: extraFiles });
  return mod;
};

export { bootGameModule };
