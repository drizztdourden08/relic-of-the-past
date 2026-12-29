/* @layer renderer-app @kind logic */
import type { ArchipelagoGame } from '@drizztdourden08/brock-randomizer';
import { setOnlineBits } from '@app/game/gate-word-5';
import { onlineBitsFor } from './rotp-ap-online-bits';
import { forgetTakenAhead } from './taken-ahead';

const rotpApArm: NonNullable<ArchipelagoGame<unknown, unknown>['arm']> = (connection) => {
  forgetTakenAhead();
  setOnlineBits(onlineBitsFor(connection.deathLink));
};

export { rotpApArm };
