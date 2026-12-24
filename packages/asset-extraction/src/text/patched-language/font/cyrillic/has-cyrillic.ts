/* @layer shared-asset-extraction @kind logic */
const hasCyrillic = (tokens: readonly string[]): boolean => tokens.some((token) => /\p{Script=Cyrillic}/u.test(token));

export { hasCyrillic };
