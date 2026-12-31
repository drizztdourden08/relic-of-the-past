/* @layer renderer-hud @kind component */
import { HudBox } from '../../primitives/HudBox';
import { PauseBorderBox } from '../../primitives/PauseBorderBox';
import { PauseHeading } from '../../composites/PauseHeading';
import { PauseEquipSlot } from '../../composites/PauseEquipSlot';
import { GLYPH_SIZE } from '../../composites/PauseText';
import { PANEL_COLS } from './PauseEquipmentPanel.constants';
import { dungeonFlags } from './behavior/dungeon-flags';
import type { PauseEquipmentPanelProps } from './PauseEquipmentPanel.type';
import { EquipDots } from './sub-components/EquipDots';
import { EquipFooter } from './sub-components/EquipFooter';

const PauseEquipmentPanel = (props: PauseEquipmentPanelProps) => {
  const { sword, shield, armor, heartPieces, isInDungeon, basket = 0, headings, headingOnFrame, scale, spritesBase, className } = props;
  const tile = 8 * scale;
  const flags = dungeonFlags(props);

  return (
    <PauseBorderBox color="yellow" cols={PANEL_COLS} rows={7} scale={scale} spritesBase={spritesBase} className={className}>
      <HudBox layout="at-origin">
        <PauseHeading
          name="equipment" tiles={5} word={headings?.equipment} fit={PANEL_COLS * GLYPH_SIZE} isOnFrame={headingOnFrame}
          scale={scale} spritesBase={spritesBase}
        />
      </HudBox>

      <HudBox style={{ position: 'absolute', top: tile, left: 0 }}>
        <PauseEquipSlot type="sword" level={sword} scale={scale} spritesBase={spritesBase} />
      </HudBox>
      <HudBox style={{ position: 'absolute', top: tile, left: tile * 3 }}>
        <PauseEquipSlot type="shield" level={shield} scale={scale} spritesBase={spritesBase} />
      </HudBox>
      <HudBox style={{ position: 'absolute', top: tile, left: tile * 6 }}>
        <PauseEquipSlot type="armor" level={armor} scale={scale} spritesBase={spritesBase} />
      </HudBox>

      <EquipDots tile={tile} spritesBase={spritesBase} />
      <EquipFooter
        isInDungeon={isInDungeon}
        heartPieces={heartPieces}
        basket={basket}
        hasMap={flags.hasMap}
        hasCompass={flags.hasCompass}
        hasBigKey={flags.hasBigKey}
        headingWord={headings?.['dungeon-item']}
        hidesHeading={headingOnFrame}
        scale={scale}
        spritesBase={spritesBase}
      />
    </PauseBorderBox>
  );
};

export { PauseEquipmentPanel };
