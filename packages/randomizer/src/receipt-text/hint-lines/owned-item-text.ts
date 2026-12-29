/* @layer shared-game @kind logic */
import { foreignNameOf, GAMES_WITH_RECORDED_NAMES } from '../foreign-name';
import { primary } from '../highlight-markup/primary';
import { numberedItemLabel } from '../numbered-item-label';
import { fillText } from '../receipt-voice';
import { cutWords } from './cut-words';
import { hintPlayerText } from './hint-player-text';
import { HINT_TEXTS } from './hint-texts/hint-texts.constants';
import type { HintForeignItem } from '../../world/telepathic-hints';
import type { HintLineSources } from './hint-lines.type';

const ownedItemText = ({ item, player, game }: HintForeignItem, sources: HintLineSources): string => {
  const { voice } = sources;
  const texts = HINT_TEXTS[voice.language];
  const shownPlayer = hintPlayerText(player, sources);
  const { owned, ownedAlone } = shownPlayer === undefined ? texts.hidden : texts;
  const name = cutWords(foreignNameOf(item, game, voice));
  const isDrawn = name !== '' && (voice.draws?.(name) ?? true);
  const isRecorded = game !== undefined && GAMES_WITH_RECORDED_NAMES.has(game);
  const shown = isRecorded ? numberedItemLabel(item, undefined, voice) : primary(name);
  return fillText(isDrawn ? owned : ownedAlone, { item: shown, player: shownPlayer ?? '' });
};

export { ownedItemText };
