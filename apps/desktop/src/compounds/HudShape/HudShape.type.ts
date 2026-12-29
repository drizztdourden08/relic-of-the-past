/* @layer renderer-hud @kind types */
import type { HudShapePictures, HudShapeSpec } from '@rotp/hud';
import type { HeartMode } from '../../primitives/HudHeart';

interface HudShapeProps {
  spec: HudShapeSpec;
  scope: Readonly<Record<string, number>>;
  heartMode: HeartMode;
  scale: number;
}

interface PictureShapeProps extends HudShapeProps { pictures: HudShapePictures }

interface DrawnOutline {
  width: number;
  color: string;
  rimWidth: number;
}

export type { DrawnOutline, HudShapeProps, PictureShapeProps };
