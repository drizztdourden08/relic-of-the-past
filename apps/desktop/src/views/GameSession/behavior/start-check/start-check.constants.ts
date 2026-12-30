/* @layer renderer-appshell @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const EXPERIMENTAL_ON = { developerToolsEnabled: true, experimentalFeaturesEnabled: true } as const;

const LOBBY_WAITS = msg('views-game-session:notStarted.lobbyWaits');
const NO_GAME_FILES = msg('views-game-session:notStarted.noGameFiles');

const NOT_STARTED_TOAST_ID = 'game-not-started';

export { EXPERIMENTAL_ON, LOBBY_WAITS, NO_GAME_FILES, NOT_STARTED_TOAST_ID };
