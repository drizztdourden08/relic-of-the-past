/* @layer renderer-hud @kind component */
import { drawDpad } from '@app/hud/dpad-picture';
import { dotsOf } from '@app/hud/whole-dots';
import { HudCanvas } from '../../primitives/HudCanvas';
import type { HudDpadProps } from './HudDpad.type';
import { useDpadPictures } from './behavior/useDpadPictures';

const HudDpad = (props: HudDpadProps) => {
  const { glyph, held, scale, size } = props;
  const pictures = useDpadPictures(glyph);
  const dots = dotsOf(size * scale);

  return <HudCanvas dots={dots} picture={pictures && drawDpad(pictures, held, dots)} />;
};

export { HudDpad };
