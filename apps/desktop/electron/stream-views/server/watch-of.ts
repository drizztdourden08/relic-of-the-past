/* @layer electron-main @kind logic */
import { FEED_PATH_PREFIX, routeById, routeByPath, sceneIdOfPath } from '@rotp/stream-views';
import type { RouteDef, SliceKind } from '@rotp/stream-views';
import type { ServerConfig, Watch } from './server.type';

const isRoute = (route: RouteDef | null): route is RouteDef => route !== null;

const picturesOf = (shown: readonly RouteDef[]): Pick<Watch, 'frames' | 'bare'> => ({
  frames: shown.some(({ frames, bare }) => frames && bare !== true),
  bare: shown.some(({ frames, bare }) => frames && bare === true),
});

const sceneWatch = (path: string, { scenes, routes }: ServerConfig): Watch | null => {
  const sceneId = sceneIdOfPath(path);
  const scene = scenes.find(({ id }) => id === sceneId);
  if (!scene) return null;
  const shown = scene.boxes.map(({ route }) => routeById(route)).filter(isRoute).filter(({ id }) => routes[id].on);
  const needs = new Set<SliceKind>(shown.flatMap((route) => route.needs));
  return { path, route: null, needs: [...needs], ...picturesOf(shown), sound: false };
};

const watchOf = (feedPath: string, config: ServerConfig): Watch | null => {
  if (!feedPath.startsWith(`${FEED_PATH_PREFIX}/`)) return null;
  const path = feedPath.slice(FEED_PATH_PREFIX.length);
  const route = routeByPath(path);
  if (!route) return sceneWatch(path, config);
  const { id, needs, sound } = route;
  return config.routes[id].on ? { path, route: id, needs, ...picturesOf([route]), sound } : null;
};

export { watchOf };
