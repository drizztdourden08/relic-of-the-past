/* @layer electron-main @kind logic */
import { readJsonFile } from '@drizztdourden08/brock-electron/main';
import type { HandlerGroup, MainContext } from '@drizztdourden08/brock-electron/main';
import { loadStreamViewsHost } from '../stream-views/host/load-stream-views-host';
import { SETTINGS_PATH } from '../stream-views/host/host.constants';
import type { StreamViewsHost } from '../stream-views/host/host.type';

const register = (ctx: MainContext): void => {
  const settingsFile = ctx.paths.data(...SETTINGS_PATH);
  const loaded: { host: StreamViewsHost | null } = { host: null };
  const host = (): StreamViewsHost => (loaded.host ??= loadStreamViewsHost(ctx, settingsFile));

  ctx.handle('streamViews:getSettings', async () => host().getSettings());
  ctx.handle('streamViews:saveSettings', async (_event, settings) => host().saveSettings(settings));
  ctx.handle('streamViews:newKey', async () => host().newKey());
  ctx.handle('streamViews:status', () => Promise.resolve(host().status()));
  ctx.handle('streamViews:connectFeed', ({ sender }, { spriteFolder }) => Promise.resolve(host().connectFeed({ sender, spriteFolder })));

  void readJsonFile<{ enabled?: unknown } | null>(settingsFile, null)
    .then((saved) => (saved?.enabled === true ? host().start() : undefined))
    .catch((error: unknown) => ctx.log(`[stream views] did not start: ${String(error)}`, 'error'));
};

const streamViewsHandlers: HandlerGroup = { id: 'stream-views', register };

export { streamViewsHandlers };
