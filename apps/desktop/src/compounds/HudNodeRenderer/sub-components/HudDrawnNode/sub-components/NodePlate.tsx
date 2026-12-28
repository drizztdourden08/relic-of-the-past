/* @layer renderer-hud @kind component */
import { HudBox } from '../../../../../primitives/HudBox';
import { plateStyle } from '../../../behavior/plate-style';
import { styleToCss } from '../../../behavior/style-to-css';
import type { DrawnPartProps } from '../HudDrawnNode.type';
import { FramePlate } from './FramePlate';
import { PicturePlate } from './PicturePlate';

const NodePlate = ({ placed, surface }: DrawnPartProps) => {
  const style = plateStyle(placed.node);
  if (!style) return null;
  const { frame, picture, texture, background, ...rest } = style;
  const layered = picture !== undefined || texture !== undefined;
  const plain = frame || layered ? rest : { ...rest, background };

  return (
    <HudBox
      layout="overlay"
      style={{
        boxSizing: 'border-box', transition: 'inherit',
        ...styleToCss(plain, surface.dataScope, placed.scale * surface.scale),
      }}
    >
      {layered && (
        <PicturePlate placed={placed} surface={surface} look={{ picture, texture, ...(frame ? {} : { background }) }} />
      )}
      {frame && <FramePlate placed={placed} surface={surface} frame={frame} />}
    </HudBox>
  );
};

export { NodePlate };
