/* @layer renderer-hud @kind types */
import type { HudMapSpec } from '@rotp/hud';
import type { HudMapContent } from '../../../../HudMap';

interface MapPictureProps {
  spec: HudMapSpec;
  maps: HudMapContent;
  reach: number;
  sign: number;
  width: number;
  height: number;
}

export type { MapPictureProps };
