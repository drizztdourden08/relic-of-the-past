/* @layer electron-preload @kind logic */
import { ipcRenderer } from 'electron';
import type { PreloadNamespace } from '@drizztdourden08/brock-electron/preload';
import { FEED_PORT_CHANNEL, FEED_PORT_MESSAGE } from '@rotp/stream-views';
import type { StreamViewsApi } from '../../src/ipc/stream-views-contract.type';

const streamViewsNamespace: PreloadNamespace = {
  id: 'streamViews',
  build: ({ invoke, subscribe }): StreamViewsApi => {
    ipcRenderer.on(FEED_PORT_CHANNEL, ({ ports }) => {
      window.postMessage({ type: FEED_PORT_MESSAGE }, '*', [...ports]);
    });
    return {
      getSettings: () => invoke('streamViews:getSettings'),
      saveSettings: (settings) => invoke('streamViews:saveSettings', settings),
      newKey: () => invoke('streamViews:newKey'),
      status: () => invoke('streamViews:status'),
      connectFeed: (args) => invoke('streamViews:connectFeed', args),
      onStatusChanged: (callback) => subscribe('streamViews:statusChanged', callback),
      onSettingsChanged: (callback) => subscribe('streamViews:settingsChanged', callback),
    };
  },
};

export { streamViewsNamespace };
