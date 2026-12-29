/* @layer shared-game @kind logic */
import { playerText } from '../receipt-voice';
import { NAME_LIMIT } from './hint-lines.constants';
import type { HintLineSources } from './hint-lines.type';

const hintPlayerText = (player: string | undefined, { voice, shownPlayerOf }: HintLineSources): string | undefined => {
  const shown = player === undefined || shownPlayerOf === undefined ? player : shownPlayerOf(player);
  return playerText(shown === undefined ? undefined : [...shown].slice(0, NAME_LIMIT).join(''), voice);
};

export { hintPlayerText };
