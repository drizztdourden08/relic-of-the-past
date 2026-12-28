/* @layer renderer-hud @kind component */
import { HudBox } from '../../../../../primitives/HudBox';
import { backgroundCss } from '../../../behavior/background-css';
import { stretchedCss } from '../../../behavior/stretched-css';
import { textureCss } from '../../../behavior/texture-css';
import type { PicturePlateProps } from '../HudDrawnNode.type';
import { LAYER } from './PicturePlate.constants';

const PicturePlate = ({ placed, surface, look }: PicturePlateProps) => {
  const { picture, texture, background } = look;
  const { dataScope } = surface;
  const unit = placed.scale * surface.scale;
  const stretched = picture && stretchedCss(picture, dataScope, unit);
  const shape = picture?.cut ? stretched?.mask : undefined;

  return (
    <>
      <HudBox layout="overlay" style={{ ...LAYER, ...shape }}>
        {background !== undefined && <HudBox layout="overlay" style={backgroundCss(background, dataScope)} />}
        {texture && <HudBox layout="overlay" style={textureCss(texture, dataScope, unit)} />}
      </HudBox>
      {stretched && <HudBox layout="overlay" style={stretched.drawn} />}
    </>
  );
};

export { PicturePlate };
