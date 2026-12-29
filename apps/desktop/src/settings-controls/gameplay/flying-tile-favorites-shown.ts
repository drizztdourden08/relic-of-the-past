/* @layer renderer-app @kind logic */
const flyingTileFavoritesShown = (values: Readonly<Record<string, unknown>>): boolean => values.flyingTiles === 'favorites';

export { flyingTileFavoritesShown };
