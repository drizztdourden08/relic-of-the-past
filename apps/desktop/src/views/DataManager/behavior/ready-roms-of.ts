/* @layer renderer-components @kind logic */
const readyRomsOf = (roms: RomDisplayInfo[]): RomDisplayInfo[] => roms.filter((rom) => rom.hasAssets || rom.extractionStatus === 'ready');

export { readyRomsOf };
