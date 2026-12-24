/* @layer renderer-hud @kind component */
import { PauseText } from '../../../composites/PauseText';
import { PLAIN_LETTERS } from '../HudText.constants';
import type { SpriteGlyphsProps } from '../HudText.type';
import { SpriteGlyphs } from './SpriteGlyphs';

const SpriteText = (props: SpriteGlyphsProps) => {
  const { text, face, scale, spritesBase } = props;
  if (face.set === 'hud-digits' || PLAIN_LETTERS.test(text)) return <SpriteGlyphs {...props} />;
  return <PauseText text={text} scale={scale} spritesBase={spritesBase} />;
};

export { SpriteText };
