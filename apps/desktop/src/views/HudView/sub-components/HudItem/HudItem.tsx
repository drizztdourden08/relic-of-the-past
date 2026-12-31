/* @layer renderer-hud @kind component */
import { HudCurrentItem } from '../../../../composites/HudCurrentItem';
import { useHudSettingsStore } from '../../../../stores/hud-settings-store';
import { boxedItem } from '../../behavior/boxed-item';
import type { HudItemProps } from '../../HudView.type';

const HudItem = ({ data, scale, spritesBase }: HudItemProps) => {
  const isApart = useHudSettingsStore((s) => s.originalLook.bottlesApart);
  const { itemId, itemValue } = boxedItem(data, isApart);

  return <HudCurrentItem itemId={itemId} itemValue={itemValue} scale={scale} spritesBase={spritesBase} />;
};

export { HudItem };
