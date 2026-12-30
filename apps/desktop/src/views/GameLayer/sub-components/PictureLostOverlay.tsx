/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Button, Text } from '@drizztdourden08/tessera/primitives';
import { useCoverTouchControls } from '@app/hooks/useCoverTouchControls';
import type { PictureLostOverlayProps } from './PictureLostOverlay.type';
import './PictureLostOverlay.css';

const PictureLostOverlay = (props: PictureLostOverlayProps) => {
  const { onReload } = props;
  const t = useT();
  useCoverTouchControls();

  return (
    <Box className="picture-lost-overlay" role="alert">
      <Box className="picture-lost-overlay__card">
        <Text as="h2" className="picture-lost-overlay__title">{t('views-game-layer:picture.lost.title')}</Text>
        <Text as="p" className="picture-lost-overlay__message">{t('views-game-layer:picture.lost.message')}</Text>
        <Button variant="primary" onClick={onReload}>{t('views-game-layer:picture.lost.reload')}</Button>
      </Box>
    </Box>
  );
};

export { PictureLostOverlay };
