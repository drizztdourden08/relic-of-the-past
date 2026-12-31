/* @layer renderer-hud @kind component */
import { HudCurrentItem } from '../../../../composites/HudCurrentItem';
import { ItemArtContext } from '../../../../composites/PauseItemSlot';
import { useOriginalItemArt } from '../../../../hooks/useOriginalItemArt';
import { useHudSettingsStore } from '../../../../stores/hud-settings-store';
import { boxedItem } from '../../behavior/boxed-item';
import type { HudItemProps } from '../../HudView.type';

const HudItem = ({ data, scale, spritesBase }: HudItemProps) => {
  const isApart = useHudSettingsStore((s) => s.originalLook.bottlesApart);
  const art = useOriginalItemArt();
  const { itemId, itemValue } = boxedItem(data, isApart);

  return (
    <ItemArtContext.Provider value={art}>
      <HudCurrentItem itemId={itemId} itemValue={itemValue} scale={scale} spritesBase={spritesBase} />
    </ItemArtContext.Provider>
  );
};

export { HudItem };
