/* @layer renderer-hud @kind constants */
const GAME_ART: Map<string, string> = new Map();

const GAME_ART_FOLDER = 'art/game/';

const EMPTY_PICTURE = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

const DRAWN_PIECES: ReadonlySet<string> = new Set(['art/game/scales', 'art/game/title-plate', 'art/game/frame']);

export { DRAWN_PIECES, EMPTY_PICTURE, GAME_ART, GAME_ART_FOLDER };
