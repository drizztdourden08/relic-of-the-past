/* @layer hub-core @kind logic */
import { EMAIL_LIKE } from './names.constants';
import { playerName } from './player-name';

const publicName = (userId: string, name: string): string => (EMAIL_LIKE.test(name) ? playerName(userId) : name);

export { publicName };
