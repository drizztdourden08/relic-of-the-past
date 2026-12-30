/* @layer renderer-hud @kind component */
import { resolveValue } from '@rotp/hud';
import { HudBox } from '../../../../../primitives/HudBox';
import { HudPixels } from '../../../../../primitives/HudPixels';
import { PauseHeroPortrait, POSE_ORIGIN } from '../../../../PauseHeroPortrait';
import type { PartProps } from '../HudDrawnNode.type';
import { equippedPicture } from '../behavior/equipped-picture';
import { PLAIN_POSES } from '../behavior/equipped-poses.constants';
import { heroFacing } from '../behavior/hero-facing';
import { heroPlace } from '../behavior/hero-place';
import { useHeroMoment } from '../behavior/useHeroMoment';

const HeroArt = (props: PartProps<'hero'>) => {
  const { spec, placed, surface } = props;
  const { menu, scale, dataScope } = surface;
  const hero = menu?.hero;
  const moment = useHeroMoment(spec.poses ?? [], surface);
  const { pose, tick } = moment;
  const frame = hero?.poses[PLAIN_POSES[pose] ?? pose] ?? hero?.poses.stand;
  if (!hero || !frame) return null;

  const zoom = resolveValue(spec.zoom, dataScope);
  const place = heroPlace(spec.place, zoom, placed, { frame, spot: hero.inGame });
  if (!place) return null;

  const picture = equippedPicture(hero, moment);
  if (picture) {
    const pixel = zoom * place.unit * scale;
    const { side, at, colors } = picture;
    return (
      <HudBox style={{ position: 'absolute', left: place.x * scale + (POSE_ORIGIN.x - at) * pixel, top: place.y * scale + (POSE_ORIGIN.y - at) * pixel }}>
        <HudPixels colors={colors} side={side} size={side * pixel} />
      </HudBox>
    );
  }

  return (
    <HudBox style={{ position: 'absolute', left: place.x * scale, top: place.y * scale }}>
      <PauseHeroPortrait
        sheet={hero.sheet} row={hero.row} state={frame.state}
        facing={heroFacing(spec, frame, dataScope)}
        frame={frame.frame + tick} zoom={zoom} scale={place.unit * scale}
      />
    </HudBox>
  );
};

export { HeroArt };
