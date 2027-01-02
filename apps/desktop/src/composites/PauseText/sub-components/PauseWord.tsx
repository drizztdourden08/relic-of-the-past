/* @layer renderer-hud @kind component */
import { useContext } from 'react';
import { HudBox } from '../../../primitives/HudBox';
import { HudImage } from '../../../primitives/HudImage';
import { GLYPH_GRID, KANA_OR_KANJI, MARK_ROWS, MARK_TOP } from '../PauseText.constants';
import type { PauseWordProps } from '../PauseText.type';
import { glyphsOfWord } from '../behavior/glyphs-of-word';
import { LetterArtContext } from '../behavior/letter-art-context';
import { letterFile } from '../behavior/letter-file';
import { markImage } from '../behavior/mark-image';

const PauseWord = ({ word, px, spritesBase }: PauseWordProps) => {
  const art = useContext(LetterArtContext);
  const glyphs = glyphsOfWord(word);

  if (!glyphs) {
    return (
      <HudBox
        className="pause-text__web-word"
        lang={KANA_OR_KANJI.test(word) ? 'ja' : undefined}
        style={{ height: px, fontSize: px, lineHeight: `${px}px`, paddingInlineEnd: px / GLYPH_GRID }}
      >
        {word}
      </HudBox>
    );
  }

  return (
    <>
      {glyphs.map((glyph, index) => {
        const width = px * glyph.columns;
        if (!glyph.stem) return <HudBox key={index} style={{ width, height: px }} />;
        const src = `${spritesBase}${letterFile(glyph.stem, art)}.png`;
        const letter = <HudImage key={index} src={src} width={width} height={px} block pixelated />;
        if (!glyph.mark) return letter;
        return (
          <HudBox key={index} layout="relative" style={{ width, height: px }}>
            {letter}
            <HudImage
              src={markImage(glyph.mark)}
              width={px}
              height={(px * MARK_ROWS) / GLYPH_GRID}
              pixelated
              style={{ position: 'absolute', left: 0, top: (px * MARK_TOP) / GLYPH_GRID, pointerEvents: 'none' }}
            />
          </HudBox>
        );
      })}
    </>
  );
};

export { PauseWord };
