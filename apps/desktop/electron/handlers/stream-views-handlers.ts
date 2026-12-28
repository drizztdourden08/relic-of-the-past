/* @layer electron-main @kind logic */
import { readJsonFile } from '@drizztdourden08/brock-electron/main';
import type { HandlerGroup, MainContext } from '@drizztdourden08/brock-electron/main';
import type { StreamViewsHost } from '../stream-views/host/host.type';

const SETTINGS_PATH = ['config', 'stream-views.json'] as const;

const register = (ctx: MainContext): void => {
  const settingsFile = ctx.paths.data(...SETTINGS_PATH);
  const loaded: { host: Promise<StreamViewsHost> | null } = { host: null };
  const host = (): Promise<StreamViewsHost> => {
    loaded.host ??= import('../stream-views/host/load-stream-views-host').then(({ loadStreamViewsHost }) => loadStreamViewsHost(ctx, settingsFile));
    return loaded.host;
  };

  ctx.handle('streamViews:getSettings', async () => (await host()).getSettings());
  ctx.handle('streamViews:saveSettings', async (_event, settings) => (await host()).saveSettings(settings));
  ctx.handle('streamViews:newKey', async () => (await host()).newKey());
  ctx.handle('streamViews:status', async () => (await host()).status());
  ctx.handle('streamViews:connectFeed', async ({ sender }, { spriteFolder }) => (await host()).connectFeed({ sender, spriteFolder }));

  void readJsonFile<{ enabled?: unknown } | null>(settingsFile, null)
    .then((saved) => (saved?.enabled === true ? host().then((started) => started.start()) : undefined))
    .catch((error: unknown) => ctx.log(`[stream views] did not start: ${String(error)}`, 'error'));
};

const streamViewsHandlers: HandlerGroup = { id: 'stream-views', register };

export { streamViewsHandlers };
