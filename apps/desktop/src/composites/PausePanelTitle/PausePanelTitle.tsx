/* @layer renderer-hud @kind component */
import { HudBox } from '../../primitives/HudBox';
import { PauseHeading } from '../PauseHeading';
import { GLYPH_SIZE } from '../PauseText';
import type { PausePanelTitleProps } from './PausePanelTitle.type';

const PausePanelTitle = ({ name, word, cols, inset, scale, spritesBase }: PausePanelTitleProps) => (
  <HudBox style={{ position: 'absolute', top: 0, left: 8 * scale * inset, zIndex: 1, background: 'black' }}>
    <PauseHeading name={name} tiles={2} word={word} fit={(cols - inset) * GLYPH_SIZE} scale={scale} spritesBase={spritesBase} />
  </HudBox>
);

export { PausePanelTitle };
