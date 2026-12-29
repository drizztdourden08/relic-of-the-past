/* @layer package @kind logic */
import type { Place } from './place.type';
import { SHUT_ROOMS } from './shut-rooms.constants';

const isShutRoom = ({ world, screen }: Pick<Place, 'world' | 'screen'>): boolean => world === 'indoors' && SHUT_ROOMS.has(screen);

export { isShutRoom };
