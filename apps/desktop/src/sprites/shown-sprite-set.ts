/* @layer renderer-lib @kind logic */
const dressed = new Map<string, string>();

const shownSpriteSet = {
  of: (romFile: string): string => dressed.get(romFile) ?? romFile,
  show: (romFile: string, set: string | null): void => {
    if (set === null) dressed.delete(romFile);
    else dressed.set(romFile, set);
  },
};

export { shownSpriteSet };
