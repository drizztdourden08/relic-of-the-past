/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { LivePreview } from '@drizztdourden08/tessera/composites';
import { Box, EmptyState, Stack, Text } from '@drizztdourden08/tessera/primitives';
import type { RoutePreviewProps } from '../StreamViews.type';
import { useRouteSize } from '../behavior/useRouteSize';

const RoutePreview = ({ route, name, src, note }: RoutePreviewProps) => {
  const t = useT();
  const { width, height } = useRouteSize(route);
  if (note !== null || src === null) return <EmptyState size="sm" message={note ?? t('stream-views:preview.off')} />;

  return (
    <Stack gap="xs">
      <Text variant="caption" tone="dim">{t('stream-views:preview.note')}</Text>
      <Box className="stream-views__preview">
        <LivePreview src={src} title={t('stream-views:preview.title', { name })} width={width} height={height} checker />
      </Box>
    </Stack>
  );
};

export { RoutePreview };
