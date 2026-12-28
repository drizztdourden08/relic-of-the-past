/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { previewNoteOf } from '../behavior/preview-note-of';
import { routeLinksOf } from '../behavior/route-links-of';
import { RouteAddresses } from './RouteAddresses';
import { RouteOptions } from './RouteOptions';
import { RoutePreview } from './RoutePreview';
import { ROUTE_NOTES } from '../StreamViews.constants';
import type { RoutePartProps } from '../StreamViews.type';

const RouteDetail = ({ model, route }: RoutePartProps) => {
  const t = useT();
  const { settings, status, phase, streamer } = model;
  const routeNote = ROUTE_NOTES[route.id];
  const name = t(`stream-views:route.${route.id}`);
  const links = routeLinksOf(status, { path: route.path, key: settings.networkKey, streamer });
  const noteKey = previewNoteOf({ phase, fault: status.fault, sound: route.sound, soundToStream: settings.sound === 'stream', on: settings.routes[route.id].on });
  const rate = status.clients.filter(({ path }) => path === route.path).reduce((sum, client) => sum + client.framesPerSecond, 0);

  return (
    <Box className="stream-views__detail">
      <Stack gap="md">
        <Text variant="title">{name}</Text>
        {routeNote && <Text variant="caption" tone="dim">{t(routeNote)}</Text>}
        <RoutePreview route={route} name={name} src={links.preview} note={noteKey === null ? null : t(noteKey)} />
        <RouteAddresses route={route} links={links} />
        {rate > 0 && <Text variant="caption" tone="dim">{t('stream-views:stats.frames', { rate: Math.round(rate) })}</Text>}
      </Stack>
      <RouteOptions model={model} route={route} />
    </Box>
  );
};

export { RouteDetail };
