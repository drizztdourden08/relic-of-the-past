/* @layer electron-preload @kind entry */
import { BASE_EVENT_MAP, BASE_INVOKE_MAP, BASE_SEND_MAP, composeMaps } from '@drizztdourden08/brock-core';
import { createPreloadBridge } from '@drizztdourden08/brock-electron/preload';
import { preloadNamespaces } from '../.brock/modules.preload';
import { APP_EVENT_MAP, APP_INVOKE_MAP, APP_SEND_MAP } from '../src/ipc/contract.constants';
import type { SpritesUrlApi } from '../src/ipc/sprites-url-api.type';
import { fileStem } from './preload-namespaces/file-stem';
import { shadowCastingNamespace } from './preload-namespaces/shadow-casting-namespace';
import { screenEditorNamespace } from './preload-namespaces/screen-editor-namespace';
import { streamViewsNamespace } from './preload-namespaces/stream-views-namespace';

const helpers: SpritesUrlApi = {
  getSpritesBaseUrl: (romFile) => `app-sprite://sprites/${fileStem(romFile)}/`,
};

createPreloadBridge({
  maps: {
    invoke: composeMaps(BASE_INVOKE_MAP, APP_INVOKE_MAP),
    send: composeMaps(BASE_SEND_MAP, APP_SEND_MAP),
    events: composeMaps(BASE_EVENT_MAP, APP_EVENT_MAP),
  },
  namespaces: [...preloadNamespaces, shadowCastingNamespace, screenEditorNamespace, streamViewsNamespace],
  helpers: { ...helpers },
  debugGlobal: { name: '__relicDebug', values: { forceAspect: process.env.RELIC_FORCE_ASPECT ?? null } },
});
