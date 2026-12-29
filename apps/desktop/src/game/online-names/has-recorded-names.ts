/* @layer bridge-wasm @kind logic */
import { GAMES_WITH_RECORDED_NAMES } from '@rotp/randomizer';

const hasRecordedNames = (game: string | undefined): boolean => game === undefined || GAMES_WITH_RECORDED_NAMES.has(game);

export { hasRecordedNames };
