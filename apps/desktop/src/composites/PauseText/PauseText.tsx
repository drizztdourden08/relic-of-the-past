/* @layer renderer-hud @kind component */
import { HudBox } from '../../primitives/HudBox';
import { GLYPH_GRID, GLYPH_SIZE, MARK_RISE, PAUSE_DIM_OPACITY } from './PauseText.constants';
import type { PauseTextProps } from './PauseText.type';
import { fittedSize } from './behavior/fitted-size';
import { hasRaisedMark } from './behavior/has-raised-mark';
import { splitWords } from './behavior/split-words';
import { PauseWord } from './sub-components/PauseWord';
import './PauseText.css';

const PauseText = (props: PauseTextProps) => {
  const { text, scale, size = GLYPH_SIZE, fit, stacked = false, dim = false, spritesBase } = props;

  const px = fittedSize(text, size, fit) * scale;
  const headroom = stacked && hasRaisedMark(text) ? (px * MARK_RISE) / GLYPH_GRID : undefined;

  return (
    <HudBox style={{ display: 'flex', height: px, marginTop: headroom, opacity: dim ? PAUSE_DIM_OPACITY : 1 }}>
      {splitWords(text).map((word, index) => (
        <PauseWord key={index} word={word} px={px} spritesBase={spritesBase} />
      ))}
    </HudBox>
  );
};

export { PauseText };
