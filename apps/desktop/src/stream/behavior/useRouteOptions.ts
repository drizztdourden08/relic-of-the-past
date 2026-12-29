/* @layer renderer-app @kind hook */
import { useMemo } from 'react';
import { parseOptions } from '@rotp/stream-views';
import type { RouteDef } from '@rotp/stream-views';
import { useStreamStore } from '../store/useStreamStore';
import { NO_SAVED_OPTIONS } from '../stream.constants';
import type { RouteOptions } from '../stream.type';

const useRouteOptions = (route: RouteDef): RouteOptions => {
  const saved = useStreamStore((s) => s.setup?.options) ?? NO_SAVED_OPTIONS;
  return useMemo(() => parseOptions(route, saved, new URLSearchParams(window.location.search)), [route, saved]);
};

export { useRouteOptions };
