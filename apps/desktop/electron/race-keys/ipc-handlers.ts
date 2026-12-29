/* @layer electron-main @kind logic */
import type { MainContext } from '@drizztdourden08/brock-electron/main';
import { getSecrets } from '@drizztdourden08/brock-secrets/main';
import { createRaceKeys } from './create-race-keys';
import { PLACE_SECRET } from './race-keys.constants';
import { readPlace } from './read-place';

const registerRaceKeyHandlers = (ctx: MainContext): void => {
  const secrets = getSecrets(ctx);
  const keys = createRaceKeys(secrets);

  ctx.handle('race:publicKey', (_event, profileId) => keys.publicKey(profileId));

  ctx.handle('race:sign', (_event, profileId, text) => keys.sign(profileId, text));

  ctx.handle('race:readPlace', async (_event, profileId) => readPlace(await secrets.get(`${PLACE_SECRET}${profileId}`)));

  ctx.handle('race:keepPlace', async (_event, profileId, place) => {
    if (!secrets.canStore()) return false;
    await secrets.set(`${PLACE_SECRET}${profileId}`, JSON.stringify(place));
    return true;
  });

  ctx.handle('race:forget', async (_event, profileId) => {
    await keys.forget(profileId);
    await secrets.delete(`${PLACE_SECRET}${profileId}`);
  });
};

export { registerRaceKeyHandlers };
