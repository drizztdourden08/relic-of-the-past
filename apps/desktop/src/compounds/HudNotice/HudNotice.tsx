/* @layer renderer-hud @kind component */
import { useMemo } from 'react';
import { HudNoticeFrame } from '../../primitives/HudNoticeFrame';
import { HudNodeRenderer } from '../HudNodeRenderer';
import { placeNotice } from './behavior/place-notice';
import { NOTICE_CONTENT } from './HudNotice.constants';
import type { HudNoticeProps } from './HudNotice.type';

const HudNotice = (props: HudNoticeProps) => {
  const { design, values, timing, scale, spritesBase, streamer = false, words } = props;
  const placed = useMemo(
    () => placeNotice(design, values, { streamer, words }),
    [design, values, streamer, words],
  );
  if (!placed) return null;

  return (
    <HudNoticeFrame width={placed.box.w * scale} height={placed.box.h * scale} scale={scale} timing={timing}>
      <HudNodeRenderer
        nodes={placed.nodes} scale={scale} content={NOTICE_CONTENT} spritesBase={spritesBase}
        origin={placed.box} dataScope={placed.scope} words={words}
      />
    </HudNoticeFrame>
  );
};

export { HudNotice };
