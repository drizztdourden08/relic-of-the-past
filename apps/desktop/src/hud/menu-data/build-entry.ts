/* @layer renderer-hud @kind logic */
import type { HudMenuEntry } from '@rotp/hud';
import { hudItemTexts } from '../item-texts';
import type { EntrySpec } from './menu-data.type';
import { NOT_FOUND } from './missing-texts.constants';

const buildEntry = (spec: EntrySpec): HudMenuEntry => {
  const { id, i18n, picture, textId = id, textAmount = 0, missing = NOT_FOUND, numbers } = spec;
  const lines = hudItemTexts(textId, i18n, textAmount);
  return {
    id,
    numbers,
    texts: {
      name: lines?.name ?? '', text: lines?.text ?? '', group: lines?.rule ?? '', picture, missing: i18n.text(missing),
    },
  };
};

export { buildEntry };
