/* @layer packages @kind logic */
const firstRepeat = (names: readonly string[]): string | null => names.find((name, at) => names.indexOf(name) !== at) ?? null;

export { firstRepeat };
