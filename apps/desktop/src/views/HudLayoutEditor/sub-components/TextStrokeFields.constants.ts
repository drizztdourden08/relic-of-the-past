/* @layer renderer-components @kind constants */
import type { HudTextStroke } from '@rotp/hud';
import { HUD_WHITE } from '../HudLayoutEditor.constants';
import type { TextLine } from './TextStrokeFields.type';

const LINE_START: Readonly<Record<TextLine, HudTextStroke>> = {
  stroke: { width: 1, color: 'var(--game-stroke)' },
  underline: { width: 1, color: HUD_WHITE },
};

export { LINE_START };
