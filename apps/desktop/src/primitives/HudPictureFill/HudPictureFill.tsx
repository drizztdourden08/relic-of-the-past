/* @layer renderer-hud @kind component */
import { HudBox } from '../HudBox';
import { HudImage } from '../HudImage';
import { PICTURE_FILL_MS } from './HudPictureFill.constants';
import type { HudPictureFillProps } from './HudPictureFill.type';

const HudPictureFill = (props: HudPictureFillProps) => {
  const { full, empty, width, height, fraction, from = 0, to = 1, moves = false } = props;
  const share = Math.min(Math.max(fraction, 0), 1);
  const hidden = share >= 1 ? 0 : 1 - (share <= 0 ? 0 : from + (to - from) * share);
  const size = { width, height };

  return (
    <HudBox style={{ position: 'relative', ...size }}>
      {empty !== undefined && <HudImage atOrigin src={empty} {...size} />}
      <HudImage
        atOrigin src={full} {...size}
        style={{
          clipPath: `inset(0 ${hidden * 100}% 0 0)`,
          ...(moves ? { transition: `clip-path ${PICTURE_FILL_MS}ms ease-out` } : {}),
        }}
      />
    </HudBox>
  );
};

export { HudPictureFill };
