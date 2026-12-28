/* @layer renderer-components @kind logic */
import type { HudProblemPlace } from '@rotp/hud';
import { elementName, screenName } from '@app/hud-layout-editing/place-name';
import { fieldLabel } from './field-label';
import { PLACE_MARK } from './ship-list.constants';
import type { ShipTools } from './ship-list.type';

const brokenText = (tools: ShipTools, place: HudProblemPlace): string => {
  const { t, text } = tools;
  const { screen, part, field } = place;
  const label = fieldLabel(field);
  const where = [
    screen && screenName(tools, screen),
    elementName(tools, place),
    part && t('hud-editor:ship.in-part', { name: part }),
    label && text(label),
  ].filter(Boolean).join(PLACE_MARK);
  return where === '' ? t('hud-editor:ship.broken-somewhere') : t('hud-editor:ship.broken', { where });
};

export { brokenText };
