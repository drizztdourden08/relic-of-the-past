/* @layer bridge-wasm @kind logic */
import type { AtlasGraph } from '../atlas';
import { enoughKeys } from './enough-keys';
import { findPath } from './find-path';
import { routeLegs } from './route-legs';
import type { RouteAnswer, RouteQuery } from './route.type';

const findRoute = (graph: AtlasGraph, query: RouteQuery): RouteAnswer => {
  const path = query.from < 0 || query.targets.length === 0 ? null : findPath(graph, query);
  return path && enoughKeys(graph, path, query.has) ? { kind: 'route', route: routeLegs(graph, path) } : { kind: 'not-yet' };
};

export { findRoute };
