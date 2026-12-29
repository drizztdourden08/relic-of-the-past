/* @layer renderer-hud @kind logic */
import { capColor, resolveValue } from '@rotp/hud';
import type { CapLook } from '@app/hud/glyph-cap';
import { lineColor } from '../../HudDrawnNode/behavior/line-color';
import { PLAIN_CAP, PLAIN_LETTER } from './cap-look.constants';
import type { CapArgs } from './cap-look.type';
import { capPlace } from './cap-place';

const capLook = (args: CapArgs): CapLook => {
  const { cap, content, dataScope } = args;
  const { edge, edgeWidth, light, shade, pressed } = { ...PLAIN_CAP, ...cap };
  const letter = { ...PLAIN_LETTER, ...cap.letter };
  return {
    color: lineColor(capColor(cap, content.controls?.kind ?? 'generic', capPlace(args))),
    letterColor: lineColor(letter.color),
    letterEdge: lineColor(letter.edge),
    letterSize: resolveValue(letter.size, dataScope),
    letterX: resolveValue(letter.x, dataScope),
    letterY: resolveValue(letter.y, dataScope),
    ...(edge === undefined ? {} : { edge: lineColor(edge) }),
    edgeWidth: resolveValue(edgeWidth, dataScope),
    light: resolveValue(light, dataScope),
    shade: resolveValue(shade, dataScope),
    pressed: resolveValue(pressed, dataScope),
  };
};

export { capLook };
