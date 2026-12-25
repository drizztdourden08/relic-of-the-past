/* @layer renderer-hud @kind component */
import { GLYPH_SIZE, PauseText } from '../../../composites/PauseText';
import { HudBox } from '../../../primitives/HudBox';
import { GAME_ART_LINE } from '../PauseNamePanel.constants';
import type { NameLineProps } from '../PauseNamePanel.type';
import { NameGlyph } from './NameGlyph';
import './NameLine.css';

const NameLine = ({ line, glyphSize, spritesBase }: NameLineProps) => (
  <HudBox className="pause-name-line">
    {GAME_ART_LINE.test(line)
      ? line.split('').map((char, idx) => (
        <NameGlyph key={idx} char={char} size={glyphSize} spritesBase={spritesBase} />
      ))
      : <PauseText text={line} scale={glyphSize / GLYPH_SIZE} spritesBase={spritesBase} />}
  </HudBox>
);

export { NameLine };
