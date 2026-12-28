/* @layer renderer-components @kind logic */
import type { NoticePart, OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import { NEUTRAL_LINE_OF } from '../CheckToasts.constants';
import type { Translate } from '../CheckToasts.type';

const isPlayer = ({ tone }: NoticePart): boolean => tone === 'player';

const withParts = (notice: OnlineNotice, parts: readonly NoticePart[]): OnlineNotice => ({
  kind: notice.kind,
  lines: [],
  text: parts.map((part) => part.text).join(''),
  parts,
});

const capitalized = (text: string): string => text.charAt(0).toLocaleUpperCase() + text.slice(1);

const maskNotice = (notice: OnlineNotice, t: Translate): OnlineNotice => {
  const line = NEUTRAL_LINE_OF[notice.kind];
  const ownDeath = notice.kind === 'deathLink' && !notice.parts.some(isPlayer);
  if (line !== undefined && !ownDeath) return withParts(notice, [{ text: t(line) }]);

  const name = t('views-game-layer:streamer.player');
  return withParts(notice, notice.parts.map((part, at) => (
    isPlayer(part) ? { ...part, text: at === 0 ? capitalized(name) : name } : part
  )));
};

export { maskNotice };
