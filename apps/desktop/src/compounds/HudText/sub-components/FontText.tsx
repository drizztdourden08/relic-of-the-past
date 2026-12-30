/* @layer renderer-hud @kind component */
import { snapGameFontSize } from '@rotp/hud';
import { HudBox } from '../../../primitives/HudBox';
import { DEFAULT_GAME_STROKE, FONT_VARS, LINE_CSS } from '../HudText.constants';
import { EvenLetters } from './EvenLetters';
import type { FontTextProps } from '../HudText.type';
import { textColor } from '../behavior/text-color';
import { strokeCss } from '../behavior/stroke-css';
import { underlineCss } from '../behavior/underline-css';
import { wrapCss } from '../behavior/wrap-css';

const FontText = (props: FontTextProps) => {
  const { text, spec, face, scope, scale, breaks, lines } = props;
  const size = (face.family === 'game' ? snapGameFontSize(face.size) : face.size) * scale;
  const stroke = spec.stroke ?? (face.family === 'game' ? DEFAULT_GAME_STROKE : undefined);
  const color = textColor(spec, face.family === 'game');
  return (
    <HudBox
      as="span"
      style={{
        fontFamily: FONT_VARS[face.family],
        fontSize: size,
        fontWeight: face.weight,
        fontStyle: spec.slant ? 'italic' : undefined,
        fontVariantCaps: spec.letterCase === 'small-caps' ? 'small-caps' : undefined,
        color,
        letterSpacing: spec.tracking !== undefined ? spec.tracking * scale : undefined,
        ...(breaks ? { ...wrapCss(spec.align, lines), ...breaks } : LINE_CSS),
        ...(stroke ? strokeCss(stroke, scope, scale) : {}),
        ...(spec.underline ? underlineCss(spec.underline, scope, { scale, isWrapped: breaks !== undefined }) : {}),
      }}
    >
      {spec.even ? <EvenLetters text={text} /> : text}
    </HudBox>
  );
};

export { FontText };
