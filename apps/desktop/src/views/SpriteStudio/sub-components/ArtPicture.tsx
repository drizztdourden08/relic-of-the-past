/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { PixelThumbnail } from '@drizztdourden08/tessera/primitives';
import { coverLayout } from '../behavior/cover-layout';
import { paintPicture } from '../behavior/paint-picture';
import { paletteOfCell } from '../behavior/palette-of-cell';
import type { ArtPictureProps } from './ArtPicture.type';

const ArtPicture = ({ target, art, label, box = 64, layout }: ArtPictureProps) => {
  const image = useMemo(
    () => (art ? paintPicture(layout ?? coverLayout(target), art, paletteOfCell(target)) : null),
    [art, layout, target],
  );

  return <PixelThumbnail image={image} box={box} label={label} />;
};

export { ArtPicture };
