/* @layer renderer-hud @kind component */
import { useContext } from 'react';
import { HudBox } from '../../../primitives/HudBox';
import { HudImage } from '../../../primitives/HudImage';
import { GLYPH_SIZE, LetterArtContext, PauseText, letterFile } from '../../../composites/PauseText';
import { WORD_FIT } from '../PauseAbilitiesPanel.constants';
import type { AbilityCellProps } from '../PauseAbilitiesPanel.type';
import './AbilityCell.css';

const AbilityCell = ({ label, word, levelled, owned, liftLevel, tile, spritesBase }: AbilityCellProps) => {
  const art = useContext(LetterArtContext);

  return (
    <HudBox className="pause-ability-cell">
      {owned && !word && label.split('').map((ch, i) => (
        <HudImage
          key={i}
          src={`${spritesBase}${letterFile(`font-letter-${ch.toLowerCase()}`, art)}.png`}
          width={tile}
          height={tile}
          block
          pixelated
        />
      ))}
      {owned && word && (
        <PauseText
          text={word}
          scale={tile / GLYPH_SIZE}
          fit={levelled ? WORD_FIT - GLYPH_SIZE : WORD_FIT}
          spritesBase={spritesBase}
        />
      )}
      {owned && levelled && (
        <HudImage
          src={`${spritesBase}${letterFile(`font-level-${liftLevel}`, art)}.png`}
          width={tile}
          height={tile}
          block
          pixelated
        />
      )}
    </HudBox>
  );
};

export { AbilityCell };
