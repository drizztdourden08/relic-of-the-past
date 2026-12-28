/* @layer shared-storage @kind logic */
const dressedStemOf = (romFile: string): string => `${romFile.replace(/\.(sfc|smc)$/i, '')} (sprite packs`;

export { dressedStemOf };
