/* @layer renderer-components @kind constants */
import type { PreviewWords } from './preview-words.type';

const PREVIEW_WORDS: PreviewWords = {
  box: (position, total) => `box ${position} of ${total}`,
  closes: 'the message closes here',
  choose: 'arrows to choose',
  restart: 'click or Space to restart',
  next: 'click or Space to continue',
  stage: ({ position, total, atEnd, hasChoice }) => {
    const action = atEnd ? 'activate to restart' : 'activate to continue';
    return `preview box ${position} of ${total}, ${action}${hasChoice ? ', arrow keys choose an option' : ''}`;
  },
  samples: 'sample values',
  playerName: (max) => `player name (${max} max)`,
  digit: 'number digit',
  cannotDraw: 'This line cannot be drawn until its missing names are fixed.',
  loading: 'Reading this set\'s font...',
};

export { PREVIEW_WORDS };
