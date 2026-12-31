/* @layer renderer-hud @kind component */
import { HudBox } from '../../primitives/HudBox';
import { PauseBorderBox } from '../../primitives/PauseBorderBox';
import { PauseButtonLabel } from '../../composites/PauseButtonLabel';
import { PauseEquipSlot } from '../../composites/PauseEquipSlot';
import { PauseHeading } from '../../composites/PauseHeading';
import { GLYPH_SIZE } from '../../composites/PauseText';
import { GRID_INSET, HEADING_INSET, INNER_COLS, INNER_ROWS, WIDE_COLS } from './PauseAbilitiesPanel.constants';
import type { PauseAbilitiesPanelProps } from './PauseAbilitiesPanel.type';
import { AbilityGrid } from './sub-components/AbilityGrid';

const PauseAbilitiesPanel = (props: PauseAbilitiesPanelProps) => {
  const { gloves, boots, flippers, moonPearl, abilityFlags, isWide = false, headings, abilityWords, scale, spritesBase, className } = props;
  const tile = 8 * scale;
  const cols = isWide ? WIDE_COLS : INNER_COLS;
  const inset = isWide ? GRID_INSET + 1 : GRID_INSET;

  return (
    <HudBox layout="relative" className={className}>
    <PauseBorderBox color="red" cols={cols} rows={INNER_ROWS} scale={scale} spritesBase={spritesBase}>
      {!isWide && (
        <HudBox layout="at-origin">
          <PauseButtonLabel button="a" scale={scale} spritesBase={spritesBase} />
        </HudBox>
      )}

      <AbilityGrid
        abilityFlags={abilityFlags} abilityWords={abilityWords} liftLevel={gloves + 1}
        inset={inset} tile={tile} spritesBase={spritesBase}
      />

      <HudBox style={{
        position: 'absolute',
        top: tile * 5,
        left: tile * inset,
        width: tile * 14,
        display: 'flex',
        justifyContent: 'space-between',
      }}>
        <PauseEquipSlot type="boots" level={boots} scale={scale} spritesBase={spritesBase} />
        <PauseEquipSlot type="gloves" level={gloves} scale={scale} spritesBase={spritesBase} />
        <PauseEquipSlot type="flippers" level={flippers} scale={scale} spritesBase={spritesBase} />
        <PauseEquipSlot type="moonPearl" level={moonPearl} scale={scale} spritesBase={spritesBase} />
      </HudBox>
    </PauseBorderBox>
    <HudBox style={{ position: 'absolute', top: 0, left: tile * HEADING_INSET, zIndex: 1, background: 'black' }}>
      <PauseHeading
        name="do" tiles={2} word={headings?.do} fit={(cols - HEADING_INSET) * GLYPH_SIZE}
        scale={scale} spritesBase={spritesBase}
      />
    </HudBox>
    </HudBox>
  );
};

export { PauseAbilitiesPanel };
