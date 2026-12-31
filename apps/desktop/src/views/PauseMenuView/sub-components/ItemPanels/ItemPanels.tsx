/* @layer renderer-hud @kind component */
import { PauseItemGrid } from '../../../../compounds/PauseItemGrid';
import { PauseNamePanel } from '../../../../compounds/PauseNamePanel';
import type { ItemPanelsProps } from '../../PauseMenuView.type';

const ItemPanels = ({ selection, brackets, nameColor, headings, scale, spritesBase }: ItemPanelsProps) => (
  <>
    <PauseItemGrid
      items={selection.displayItems}
      apart={selection.apart}
      selectedIndex={selection.selectedIndex}
      brackets={brackets}
      staticSelection={selection.isBottleSelected}
      headings={headings}
      spritesBase={spritesBase}
      scale={scale}
      className="pause-menu__items"
    />

    <PauseNamePanel
      itemName={selection.nameLines}
      itemSprite={selection.itemSprite}
      borderColor={nameColor}
      spritesBase={spritesBase}
      scale={scale}
      className="pause-menu__name"
    />
  </>
);

export { ItemPanels };
