/* @layer renderer-hud @kind component */
import { HudBox } from '../../primitives/HudBox';
import { usePauseMenu } from '../../hooks/usePauseMenu';
import { PauseItemGrid } from '../../compounds/PauseItemGrid';
import { PauseNamePanel } from '../../compounds/PauseNamePanel';
import { PauseAbilitiesPanel } from '../../compounds/PauseAbilitiesPanel';
import { useBottlePhase } from './behavior/useBottlePhase';
import { useMenuScale } from './behavior/useMenuScale';
import { useMenuSelection } from './behavior/useMenuSelection';
import { usePauseWords } from './behavior/usePauseWords';
import { BottleColumn } from './sub-components/BottleColumn';
import { StatusPanels } from './sub-components/StatusPanels';
import { GRID_COLUMNS } from './PauseMenuView.constants';
import type { PauseMenuViewProps } from './PauseMenuView.type';
import './PauseMenuView.css';

const PauseMenuView = ({ slideTransform, slideTransition }: PauseMenuViewProps = {}) => {
  const { containerRef, scale } = useMenuScale();
  const { data, config } = usePauseMenu(scale);
  const { spritesBase } = config;
  const selection = useMenuSelection(data);
  const bottle = useBottlePhase(selection.isBottleSelected);
  const words = usePauseWords();
  const tile = 8 * scale;
  const { gap, last } = data.separateBottles ? GRID_COLUMNS.split : GRID_COLUMNS.shared;

  return (
    <HudBox
      ref={containerRef}
      className="pause-menu"
      style={{ transform: slideTransform, transition: slideTransition }}
    >
      <HudBox className="pause-grid" style={{
        display: 'grid',
        gridTemplateColumns: `repeat(20, ${tile}px) ${gap * tile}px repeat(10, ${tile}px) ${last * tile}px`,
        gridTemplateRows: `repeat(28, ${tile}px)`,
      }}>
        <PauseItemGrid
          cells={selection.cells}
          split={data.separateBottles}
          selectedIndex={selection.selectedIndex}
          staticSelection={selection.isBottleSelected}
          headings={words.headings}
          spritesBase={spritesBase}
          scale={scale}
          className="pause-menu__items"
        />

        <PauseNamePanel
          itemName={selection.nameLines}
          itemSprite={selection.itemSprite}
          borderColor={bottle.showBottlePanel ? 'yellow' : 'green'}
          spritesBase={spritesBase}
          scale={scale}
          className="pause-menu__name"
        />

        <BottleColumn data={data} bottleSlot={selection.bottleSlot} bottle={bottle} scale={scale} spritesBase={spritesBase} />
        {bottle.showNormalPanels && (
          <StatusPanels data={data} headings={words.headings} swordHeading={words.swordHeading} scale={scale} spritesBase={spritesBase} />
        )}

        <PauseAbilitiesPanel
          gloves={data.gloves}
          boots={data.boots}
          flippers={data.flippers}
          moonPearl={data.moonPearl}
          abilityFlags={selection.abilityFlags}
          headings={words.headings}
          abilityWords={words.abilities}
          spritesBase={spritesBase}
          scale={scale}
          className="pause-menu__abilities"
        />
      </HudBox>
    </HudBox>
  );
};

export { PauseMenuView };
