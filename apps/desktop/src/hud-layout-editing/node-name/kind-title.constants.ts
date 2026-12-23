/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';

const SLOT_TITLES = {
  button: 'hud-editor:title.button',
  glyph: 'hud-editor:title.button-icon',
  slot: 'hud-editor:title.button-item',
} as const satisfies Readonly<Record<string, MessageKey>>;

const SHAPE_TITLES: Readonly<Record<string, MessageKey>> = {
  heart: 'hud-editor:node.heart',
  'magic-bar': 'hud-editor:node.magic-bar',
};

export { SHAPE_TITLES, SLOT_TITLES };
