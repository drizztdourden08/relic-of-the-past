/* @layer renderer-components @kind constants */
import type { PreviewWords } from '../language/compounds/preview';

const CHOOSE = 'Arrow keys choose';
const RESTART = 'Click or press Space to start again';
const NEXT = 'Click or press Space to go on';

const boxOf = (position: number, total: number): string => `Box ${position} of ${total}`;

const ENGLISH_PREVIEW_WORDS: PreviewWords = {
  box: boxOf,
  closes: 'The message closes here',
  choose: CHOOSE,
  restart: RESTART,
  next: NEXT,
  stage: ({ position, total, atEnd, hasChoice }) => (
    [boxOf(position, total), atEnd ? RESTART : NEXT, ...(hasChoice ? [CHOOSE] : [])].join(', ')
  ),
  samples: 'Sample values',
  playerName: (max) => `Player name (at most ${max})`,
  digit: 'Number digit',
  cannotDraw: 'This line cannot be shown until its missing names are fixed.',
  loading: 'Reading the font of this set...',
};

export { ENGLISH_PREVIEW_WORDS };
