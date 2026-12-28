/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Icon, IconButton, Image } from '@drizztdourden08/tessera/primitives';
import { usePictureUrl } from '../behavior/usePictureUrl';
import type { PreviewPictureProps } from './PreviewPicture.type';

const PreviewPicture = ({ preview, onRemove }: PreviewPictureProps) => {
  const t = useT();
  const url = usePictureUrl(preview.bytes);

  return (
    <Box className="sprite-studio__preview">
      <Image src={url} alt={preview.name} aspectRatio={1} fit="contain" frame />
      <Box className="sprite-studio__preview-remove">
        <IconButton size="xs" variant="secondary" label={t('views-sprite-studio:previews.remove', { name: preview.name })} onClick={() => onRemove(preview.name)}>
          <Icon name="x" />
        </IconButton>
      </Box>
    </Box>
  );
};

export { PreviewPicture };
