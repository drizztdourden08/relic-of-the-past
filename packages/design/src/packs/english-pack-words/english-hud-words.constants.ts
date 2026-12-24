/* @layer renderer-components @kind constants */
import type { HudPackViewerWords } from '../hud/HudPackViewer';

const ENGLISH_HUD_WORDS: HudPackViewerWords = {
  basedOn: (name, author) => (author === null ? `Based on ${name}` : `Based on ${name} by ${author}`),
  screens: 'Screens in this HUD',
  parts: {
    play: 'Play HUD',
    notices: 'Notices',
    startMenu: 'Start menu',
    quickMenu: 'Quick menu',
  },
  buttonPictures: 'Button pictures',
  pictureCount: (count) => `Pictures: ${count}`,
  gameSprites: (count) => `Pictures read from the player's own game: ${count}. The pack names them and does not hold them.`,
};

export { ENGLISH_HUD_WORDS };
