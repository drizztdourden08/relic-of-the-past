/* @layer shared-hud @kind logic */
import { LARGEST_ZOOM, READABLE_UNIT } from './touch-pad.constants';

const touchZoom = (unit: number): number => Math.min(LARGEST_ZOOM, Math.max(1, READABLE_UNIT / unit));

export { touchZoom };
