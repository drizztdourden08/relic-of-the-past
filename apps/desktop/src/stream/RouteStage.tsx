/* @layer renderer-app @kind component */
import { Suspense } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { useTextBridge } from '@app/shell/text-bridge-hook';
import { useBackground } from './behavior/useBackground';
import { useRouteOptions } from './behavior/useRouteOptions';
import { ROUTE_PAGES } from './routes/route-pages.constants';
import { useStreamStore } from './store/useStreamStore';
import type { RouteStageProps } from './stream.type';

const RouteStage = ({ route }: RouteStageProps) => {
  const options = useRouteOptions(route);
  const away = useStreamStore((s) => s.away);
  const Page = ROUTE_PAGES[route.id];
  useBackground(options);
  useTextBridge();

  if (!Page || away) return null;

  return (
    <Box className="stream-stage" data-route={route.id}>
      <Suspense fallback={null}>
        <Page route={route.id} options={options} />
      </Suspense>
    </Box>
  );
};

export { RouteStage };
