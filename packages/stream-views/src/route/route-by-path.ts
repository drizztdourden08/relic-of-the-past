/* @layer shared-config @kind logic */
import type { RouteDef } from './route.type';
import { STREAM_ROUTES } from './routes.constants';

const routeByPath = (path: string): RouteDef | null => STREAM_ROUTES.find((route) => route.path === path) ?? null;

export { routeByPath };
