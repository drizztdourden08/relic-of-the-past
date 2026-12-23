/* @layer renderer-hud @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { hudItemLines } from './hud-item-lines';
import type { HudItemTexts } from './hud-item-texts.type';

const hudItemTexts = (id: string, i18n: Pick<I18n, 't' | 'text'>, amount = 0): HudItemTexts | null => {
  const lines = hudItemLines(id, amount);
  if (!lines) return null;
  const text = 'place' in lines
    ? i18n.t('hud-items:dungeon.place', { place: i18n.text(lines.place) })
    : i18n.text(lines.text);
  return { name: i18n.text(lines.name), rule: i18n.text(lines.rule), text };
};

export { hudItemTexts };
