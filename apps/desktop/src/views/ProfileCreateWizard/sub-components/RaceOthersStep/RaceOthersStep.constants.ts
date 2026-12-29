/* @layer renderer-components @kind constants */
import type { LobbyChoices } from '@rotp/race-lobby';

const VISIBILITIES: readonly LobbyChoices['visibility'][] = ['all', 'finished', 'end'];

const BUILD_RULES: readonly LobbyChoices['builds'][] = ['any', 'not-failed', 'official'];

export { BUILD_RULES, VISIBILITIES };
