/* @layer renderer-hud @kind component */
import { resolveValue } from '@rotp/hud';
import { HudBox } from '../../../../../primitives/HudBox';
import { PauseHeroPortrait } from '../../../../PauseHeroPortrait';
import { FACINGS } from '../HudDrawnNode.constants';
import type { PartProps } from '../HudDrawnNode.type';
import { heroPlace } from '../behavior/hero-place';
import { useHeroMoment } from '../behavior/useHeroMoment';

const HeroArt = (props: PartProps<'hero'>) => {
  const { spec, placed, surface } = props;
  const { menu, scale, dataScope } = surface;
  const hero = menu?.hero;
  const { pose, tick } = useHeroMoment(spec.poses ?? [], surface);
  const frame = hero?.poses[pose] ?? hero?.poses.stand;
  if (!hero || !frame) return null;

  const zoom = resolveValue(spec.zoom, dataScope);
  const place = heroPlace(spec.place, zoom, placed, { frame, spot: hero.inGame });
  if (!place) return null;

  return (
    <HudBox style={{ position: 'absolute', left: place.x * scale, top: place.y * scale }}>
      <PauseHeroPortrait
        sheet={hero.sheet} row={hero.row} state={frame.state}
        facing={spec.facing ? FACINGS[spec.facing] : frame.facing ?? FACINGS.down}
        frame={frame.frame + tick} zoom={zoom} scale={place.unit * scale}
      />
    </HudBox>
  );
};

export { HeroArt };
