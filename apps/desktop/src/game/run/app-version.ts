/* @layer bridge-wasm @kind logic */
import { requireHostApi } from '@drizztdourden08/brock-react';
import { UNKNOWN_APP_VERSION } from '@rotp/game-core';

const appVersion = (): Promise<string> =>
  Promise.resolve()
    .then(() => requireHostApi().getAppVersion())
    .catch(() => UNKNOWN_APP_VERSION);

export { appVersion };
