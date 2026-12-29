/* @layer renderer-other @kind logic */
import { BASE_EVENT_MAP, BASE_INVOKE_MAP, BASE_SEND_MAP, composeMaps, detectHost } from '@drizztdourden08/brock-core';
import { installApiShim } from '@drizztdourden08/brock-react';
import { APP_EVENT_MAP, APP_INVOKE_MAP, APP_SEND_MAP } from '@app/ipc/contract.constants';
import { readShippedLight } from './read-shipped-light';
import { EMPTY_ARRAY_METHODS, SCREEN_EDITOR_STUB, STUB_RETURNS, answerStub } from './api-shim.constants';

const shadowCastingStub = { load: readShippedLight, save: async () => {}, getScreen: () => Promise.resolve(null) };

const installAppShim = (): void => {
  if (detectHost() === 'electron') return;
  installApiShim(
    {
      invoke: composeMaps(BASE_INVOKE_MAP, APP_INVOKE_MAP),
      send: composeMaps(BASE_SEND_MAP, APP_SEND_MAP),
      events: composeMaps(BASE_EVENT_MAP, APP_EVENT_MAP),
    },
    {
      listMethods: [...EMPTY_ARRAY_METHODS],
      returns: STUB_RETURNS,
      helpers: { answer: answerStub, getSpritesBaseUrl: () => '', shadowCasting: shadowCastingStub, screenEditor: SCREEN_EDITOR_STUB },
    },
  );
};

export { installAppShim };
