/* @layer shared-config @kind logic */
import type { RouteDef } from './route.type';
import { STREAM_ROUTES } from './routes.constants';

const routeById = (id: string): RouteDef | null => STREAM_ROUTES.find((route) => route.id === id) ?? null;

export { routeById };
