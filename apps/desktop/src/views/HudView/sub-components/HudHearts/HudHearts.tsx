/* @layer renderer-hud @kind component */
import { HudLife } from '../../../../compounds/HudLife';
import { HudBox } from '../../../../primitives/HudBox';
import { useHudSettingsStore } from '../../../../stores/hud-settings-store';
import type { HudHeartsProps } from '../../HudView.type';
import { HudItem } from '../HudItem';

const HudHearts = ({ data, heartMode, scale, spritesBase }: HudHeartsProps) => {
  const { itemByHearts, noLifeWord } = useHudSettingsStore((s) => s.originalLook);
  const tile = 8 * scale;
  const hearts = (
    <HudLife
      healthCurrent={data.healthCurrent}
      healthCapacity={data.healthCapacity}
      heartMode={heartMode}
      heartArt="sprite"
      showCaption={!noLifeWord}
      scale={scale}
      spritesBase={spritesBase}
    />
  );
  const placed = noLifeWord ? <HudBox style={{ marginTop: tile + scale }}>{hearts}</HudBox> : hearts;
  if (!itemByHearts) return <HudBox style={{ marginRight: 2 * tile }}>{placed}</HudBox>;

  return (
    <HudBox style={{ marginRight: 2 * tile, display: 'flex', alignItems: 'flex-start' }}>
      <HudItem data={data} scale={scale} spritesBase={spritesBase} />
      {placed}
    </HudBox>
  );
};

export { HudHearts };
