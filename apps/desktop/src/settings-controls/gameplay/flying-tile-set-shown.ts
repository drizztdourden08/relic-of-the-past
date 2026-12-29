/* @layer renderer-app @kind logic */
const flyingTileSetShown = (values: Readonly<Record<string, unknown>>): boolean => values.flyingTilesMode === 'set';

export { flyingTileSetShown };
