/* @layer hub-core @kind logic */
import { holdsEmail } from '@rotp/hub-contracts';
import { playerName } from './player-name';

const publicName = (userId: string, name: string): string => (holdsEmail(name) ? playerName(userId) : name);

export { publicName };
