/* @layer electron-main @kind logic */
import { FEED_PATH_PREFIX, routeById, routeByPath, sceneIdOfPath } from '@rotp/stream-views';
import type { RouteDef, SliceKind } from '@rotp/stream-views';
import type { ServerConfig, Watch } from './server.type';

const isRoute = (route: RouteDef | null): route is RouteDef => route !== null;

const sceneWatch = (path: string, { scenes, routes }: ServerConfig): Watch | null => {
  const sceneId = sceneIdOfPath(path);
  const scene = scenes.find(({ id }) => id === sceneId);
  if (!scene) return null;
  const shown = scene.boxes.map(({ route }) => routeById(route)).filter(isRoute).filter(({ id }) => routes[id].on);
  const needs = new Set<SliceKind>(shown.flatMap((route) => route.needs));
  return { path, route: null, needs: [...needs], frames: shown.some(({ frames }) => frames), sound: false };
};

const watchOf = (feedPath: string, config: ServerConfig): Watch | null => {
  if (!feedPath.startsWith(`${FEED_PATH_PREFIX}/`)) return null;
  const path = feedPath.slice(FEED_PATH_PREFIX.length);
  const route = routeByPath(path);
  if (!route) return sceneWatch(path, config);
  const { id, needs, frames, sound } = route;
  return config.routes[id].on ? { path, route: id, needs, frames, sound } : null;
};

export { watchOf };
