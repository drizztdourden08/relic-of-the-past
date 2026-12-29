/* @layer renderer-app @kind logic */
type Values = Readonly<Record<string, unknown>>;

const flyingTileDesignShown = (values: Values): boolean => values.flyingTilesMode === 'one';

const flyingTileSetShown = (values: Values): boolean => values.flyingTilesMode === 'set';

export { flyingTileDesignShown, flyingTileSetShown };
