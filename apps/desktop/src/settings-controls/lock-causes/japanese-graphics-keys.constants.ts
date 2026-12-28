/* @layer renderer-app @kind constants */
const JAPANESE_GRAPHICS_KEYS: readonly string[] = [
  'jaFileSelectStyle',
  'originalTitle',
];

const JAPANESE_PIECE_OF_KEY: Readonly<Record<string, 'bullyFriend' | 'easternSymbol' | 'fontImported'>> = {
  bullyFriendSad: 'bullyFriend',
  originalEasternSymbol: 'easternSymbol',
  largeHylianGlyphs: 'fontImported',
};

export { JAPANESE_GRAPHICS_KEYS, JAPANESE_PIECE_OF_KEY };
