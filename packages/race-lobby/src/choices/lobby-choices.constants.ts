/* @layer packages @kind constants */
import type { LobbyChoices, LobbyDoor } from './lobby-choices.type';

const CLASSIC_LOBBY: LobbyChoices = { door: 'anybody', visibility: 'all', countdownMs: 15000, late: true, builds: 'any', places: null };

const COUNTDOWNS_MS: readonly number[] = [5000, 10000, 15000, 30000, 60000];

const PLACE_CHOICES: readonly (number | null)[] = [2, 4, 8, 16, null];

const DOORS: readonly LobbyDoor[] = ['anybody', 'addresses', 'password'];

const SERVED_DOORS: ReadonlySet<LobbyDoor> = new Set<LobbyDoor>(['anybody']);

export { CLASSIC_LOBBY, COUNTDOWNS_MS, DOORS, PLACE_CHOICES, SERVED_DOORS };
