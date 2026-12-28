/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Flex, PixelThumbnail } from '@drizztdourden08/tessera/primitives';
import type { BuildingPicturesProps } from './BuildingPictures.type';

const BuildingPictures = ({ name, art }: BuildingPicturesProps) => {
  const t = useT();
  if (!art) return null;

  return (
    <Flex justify="center" gap="md" className="sprite-studio__detail-art">
      <PixelThumbnail image={art.game} box={128} fit="contain" label={t('views-sprite-studio:art.game', { name })} />
      <PixelThumbnail image={art.patched} box={128} fit="contain" label={t('views-sprite-studio:art.new', { name })} />
    </Flex>
  );
};

export { BuildingPictures };
