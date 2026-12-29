/* @layer renderer-hud @kind component */
import { HUD_ART, resolveValue } from '@rotp/hud';
import { pictureUrl } from '@app/hud/picture-url';
import { wholeDots } from '@app/hud/whole-dots';
import { HudPictureFill } from '../../../primitives/HudPictureFill';
import { drawnFill } from '../behavior/drawn-fill';
import type { PictureShapeProps } from '../HudShape.type';

const PictureShape = ({ spec, pictures, scope, heartMode, scale }: PictureShapeProps) => {
  const { full, empty, from, to } = pictures;
  const { w = 0, h = 0 } = HUD_ART[full] ?? {};

  return (
    <HudPictureFill
      full={pictureUrl(full, '')} empty={empty && pictureUrl(empty, '')}
      width={wholeDots(w * scale)} height={wholeDots(h * scale)}
      fraction={drawnFill(spec, scope, heartMode)}
      from={resolveValue(from ?? 0, scope)} to={resolveValue(to ?? 1, scope)}
      moves={heartMode === 'smooth'}
    />
  );
};

export { PictureShape };
