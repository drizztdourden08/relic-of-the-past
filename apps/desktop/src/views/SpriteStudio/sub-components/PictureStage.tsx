/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box, Flex, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { PixelCanvas } from '@app/compounds/PixelCanvas';
import type { EditorPartProps } from '../behavior/editor-screen.type';
import { CELL } from '../behavior/studio-art.constants';
import { PoseTimeline } from './PoseTimeline';

const PictureStage = ({ editor }: EditorPartProps) => {
  const t = useT();
  const { target, view, tools, image, gameImage, previousImage } = editor;
  const unders = { none: null, previous: previousImage, game: gameImage };
  const mark = useMemo(() => {
    const placed = view.layout.placements.find((placement) => placement.cell === tools.cell);
    return placed ? { x: placed.x, y: placed.y, size: CELL } : null;
  }, [tools.cell, view.layout]);

  return (
    <Stack gap="lg" className="sprite-studio__stage">
      <Flex gap="xl" justify="center" align="start" className="sprite-studio__canvases">
        <Stack gap="xs" align="center">
          <PixelCanvas
            image={image}
            label={t('views-sprite-studio:canvas.label', { name: target.name })}
            zoom={view.zoom}
            under={unders[view.under]}
            cellSize={CELL}
            mark={mark}
            onStroke={tools.onStroke}
          />
          <Text variant="caption" tone="muted">{t('views-sprite-studio:canvas.size', { width: image.width, height: image.height })}</Text>
        </Stack>
        {view.mode === 'side' && (
          <Stack gap="xs" align="center">
            <PixelCanvas image={gameImage} label={t('views-sprite-studio:art.game', { name: target.name })} zoom={view.zoom} cellSize={CELL} />
            <Text variant="caption" tone="muted">{t('views-sprite-studio:canvas.gameSide')}</Text>
          </Stack>
        )}
      </Flex>
      <Box className="sprite-studio__timeline-slot">
        <PoseTimeline editor={editor} />
      </Box>
    </Stack>
  );
};

export { PictureStage };
