/* @layer renderer-hud @kind component */
import { HudBox } from '../../primitives/HudBox';
import { PauseLabel } from '../../primitives/PauseLabel';
import { GLYPH_SIZE, PauseText, hasRaisedMark } from '../PauseText';
import { MARKED_GLYPH } from './PauseHeading.constants';
import type { PauseHeadingProps } from './PauseHeading.type';

const PauseHeading = ({ name, tiles, word, fit, scale, spritesBase }: PauseHeadingProps) => {
  if (!word) return <PauseLabel name={name} tiles={tiles} scale={scale} spritesBase={spritesBase} />;

  const size = hasRaisedMark(word) ? MARKED_GLYPH : GLYPH_SIZE;

  return (
    <HudBox style={{ display: 'flex', alignItems: 'flex-end', height: GLYPH_SIZE * scale }}>
      <PauseText text={word} scale={scale} size={size} fit={fit} spritesBase={spritesBase} />
    </HudBox>
  );
};

export { PauseHeading };
