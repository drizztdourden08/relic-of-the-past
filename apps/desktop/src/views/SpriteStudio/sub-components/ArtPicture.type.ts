/* @layer renderer-components @kind types */
import type { PixelThumbnailBox } from '@drizztdourden08/tessera/primitives';
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { PictureLayout, StudioArt } from '../behavior/studio-art.type';

type ArtPictureProps = {
  target: SpriteTargetRecord;
  art: StudioArt | undefined;
  label: string;
  box?: PixelThumbnailBox;
  layout?: PictureLayout;
};

export type { ArtPictureProps };
