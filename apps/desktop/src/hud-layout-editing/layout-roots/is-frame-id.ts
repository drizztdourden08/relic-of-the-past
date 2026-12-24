/* @layer renderer-components @kind logic */
import { PAGE_FRAME_ID, PART_FRAME_ID } from './layout-roots.constants';

const isFrameId = (id: string | null | undefined): boolean => id === PART_FRAME_ID || id === PAGE_FRAME_ID;

export { isFrameId };
