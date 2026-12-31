/* @layer renderer-hud @kind component */
import { useContext } from 'react';
import { LetterArtContext, letterFile } from '../../../composites/PauseText';
import { HudBox } from '../../../primitives/HudBox';
import { HudImage } from '../../../primitives/HudImage';
import { AMPERSAND_COLS } from '../PauseNamePanel.constants';
import type { NameGlyphProps } from '../PauseNamePanel.type';

const NameGlyph = ({ char, size, spritesBase }: NameGlyphProps) => {
  const art = useContext(LetterArtContext);
  if (char === ' ') return <HudBox style={{ width: size, height: size }} />;
  if (char === '&') {
    return (
      <HudImage
        src={`${spritesBase}font-symbol-ampersand.png`}
        width={size * AMPERSAND_COLS}
        height={size}
        block
        pixelated
      />
    );
  }
  const code = char.toUpperCase();
  const isLetter = /[A-Z]/.test(code);
  const isDigit = /[0-9]/.test(code);
  if (!isLetter && !isDigit) return <HudBox style={{ width: size, height: size }} />;

  const prefix = isDigit ? 'font-digit' : 'font-letter';
  const suffix = isDigit ? code : code.toLowerCase();

  return (
    <HudImage
      src={`${spritesBase}${letterFile(`${prefix}-${suffix}`, art)}.png`}
      width={size}
      height={size}
      block
      pixelated
    />
  );
};

export { NameGlyph };
