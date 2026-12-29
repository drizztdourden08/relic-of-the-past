/* @layer shared-config @kind logic */
import type { RouteDef, RouteSize } from './route.type';
import { PICTURE_SIZE_FALLBACK } from './route-options.constants';

const sizeOfRoute = ({ size }: RouteDef, picture: RouteSize | null): RouteSize => (size === 'picture' ? picture ?? PICTURE_SIZE_FALLBACK : size);

export { sizeOfRoute };
