/* @layer renderer-app @kind logic */
const flyingTileDesignShown = (values: Readonly<Record<string, unknown>>): boolean => values.flyingTilesMode === 'one';

export { flyingTileDesignShown };
