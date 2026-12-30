/* @layer renderer-lib @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { BuildState } from '@rotp/build-code';
import { RACE_LOBBY_AT_START } from '@rotp/race-lobby';
import type { RaceLobbyState } from '@rotp/race-lobby';

const NO_HOST_KEY: RaceLobbyState = {
  ...RACE_LOBBY_AT_START,
  status: 'ended',
  failure: { code: 'no-host-key', message: msg('race-lobby:failure.no-host-key'), forgetToken: false },
};

const LOBBY_GONE: RaceLobbyState = {
  ...RACE_LOBBY_AT_START,
  status: 'ended',
  failure: { code: 'lobby-closed', message: msg('race-lobby:failure.lobby-closed'), forgetToken: false },
};

const GONE_CODES: ReadonlySet<string> = new Set(['lobby-closed', 'lobby-not-found']);

const FULL_REASON = 'lobby-full';

const SETUP_REFUSED = 'setup-refused';

const BLOCK_OPTION = 'pre_rolled';

const REPORT_GAP_MS = 1500;

const RACE_RECONNECTS = 240;

const PALACE_SETTING = 'extraDungeon';

const DEVELOPMENT_BUILD = 'development';

const OFFICIAL: BuildState = 'official';

const PROGRESS_EVERY_MS = 2000;

export {
  BLOCK_OPTION, DEVELOPMENT_BUILD, FULL_REASON, GONE_CODES, LOBBY_GONE, NO_HOST_KEY, OFFICIAL, PALACE_SETTING, PROGRESS_EVERY_MS, RACE_RECONNECTS, REPORT_GAP_MS, SETUP_REFUSED,
};
