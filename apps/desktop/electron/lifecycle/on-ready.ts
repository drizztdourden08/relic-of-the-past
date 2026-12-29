/* @layer electron-main @kind logic */
import { app } from 'electron';
import type { MainContext } from '@drizztdourden08/brock-electron/main';
import { setIssueMessages } from '@rotp/hud';
import englishHud from '@app/locales/en/hud.json';
import { bindMainText } from '../lib/main-text';
import { registerDebugCaptureProtocol } from '../protocol/debug-capture-protocol';
import { registerMissingSpriteProtocol } from '../protocol/missing-sprite';
import { registerInstallSize } from '../app/install-size-type';

const onReady = (ctx: MainContext): void => {
  bindMainText(ctx);
  setIssueMessages(englishHud);
  registerDebugCaptureProtocol();
  registerMissingSpriteProtocol();
  if (app.isPackaged) void registerInstallSize();
  ctx.log('Relic of the Past main process ready');
};

export { onReady };
