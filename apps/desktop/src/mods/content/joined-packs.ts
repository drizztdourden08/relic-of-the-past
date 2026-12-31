/* @layer renderer-app @kind logic */
const joinedPacks = (fromMods: readonly string[], own: readonly string[] | undefined): string[] => [...new Set([...fromMods, ...(own ?? [])])];

export { joinedPacks };
