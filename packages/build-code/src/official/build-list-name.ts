/* @layer packages @kind logic */
const buildListName = (system: string): string => `builds-${system.split('-')[0]}.json`;

export { buildListName };
