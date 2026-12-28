/* @layer electron-main @kind logic */
import { join } from 'path';
import { app } from 'electron';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { MainContext } from '@drizztdourden08/brock-electron/main';
import { portFor } from '@rotp/hub-contracts';
import { readPortSlot } from '@rotp/hub-contracts/node';
import { getWorkspaceRoot } from '../../screen-editor/workspace-root';
import { createStreamViewsHost } from './create-stream-views-host';
import type { StreamViewsHost } from './host.type';

const loadStreamViewsHost = (ctx: MainContext, settingsFile: string): StreamViewsHost => {
  const host = createStreamViewsHost({
    settingsFile,
    port: portFor('stream', app.isPackaged ? 0 : readPortSlot(getWorkspaceRoot())),
    pageRoots: [join(__dirname, '..', 'renderer'), join(__dirname, '..', '..', 'public')],
    devServer: app.isPackaged ? null : (process.env['ELECTRON_RENDERER_URL'] ?? null),
    spritesRoot:ctx.paths.userData('sprites'),
    allowNetwork: !ctx.flags.isAutomationLaunch(),
    soundLabel: () => ctx.i18n.text(msg('main:streamViews.playSound')),
    onStatus: (status) => ctx.emit('streamViews:statusChanged', status),
    onSettings: (settings) => ctx.emit('streamViews:settingsChanged', settings),
    log: ctx.log,
  });
  app.once('will-quit', host.stop);
  return host;
};

export { loadStreamViewsHost };
