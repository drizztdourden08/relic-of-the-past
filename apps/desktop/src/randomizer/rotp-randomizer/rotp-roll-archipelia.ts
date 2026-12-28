/* @layer renderer-app @kind logic */
import { joinedRoll } from '@drizztdourden08/brock-randomizer';
import type { RandomizerProfileConfig, RollContext } from '@drizztdourden08/brock-randomizer';
import { joinFromForm } from '@drizztdourden08/brock-randomizer/renderer';
import { joinAttempt } from '../lobby/join-attempt';
import { rotpLobbyOfConnection } from '../lobby/rotp-lobby-of-connection';
import { withDeliverable } from '@app/views/GameSession/behavior/with-deliverable';
import { LocalizedError } from '@app/storage/localized-error';
import { NO_LOBBY_MESSAGE } from '@app/views/DataManager/sub-components/profile-manager/build-randomizer-config/build-randomizer-config.constants';

const rollArchipelia = async (config: RandomizerProfileConfig, ctx: RollContext) => {
  const { lobby, lobbyCheck } = rotpLobbyOfConnection(ctx.connection);
  if (lobbyCheck.kind !== 'ok') throw new LocalizedError(NO_LOBBY_MESSAGE);
  Object.assign(config, withDeliverable({ name: '', romFile: '', randomizer: config }).randomizer);
  ctx.onProgress?.(0);
  const onProgress = (fraction: number): void => ctx.onProgress?.(fraction);
  const joined = await joinAttempt.run((signal) => joinFromForm(lobbyCheck, config, { wanted: lobby.seat, onProgress, signal }));
  if (!joined.ok) throw typeof joined.error === 'string' ? new Error(joined.error) : new LocalizedError(joined.error);
  return joinedRoll(joined);
};

export { rollArchipelia };
