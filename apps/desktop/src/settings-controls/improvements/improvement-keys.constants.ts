/* @layer renderer-app @kind constants */
import type { PicturePart } from '@rotp/features';

const PARTS_PREFIX = 'pictureParts.';
const ROOM_PARTS: ReadonlySet<PicturePart> = new Set(['roomWindows', 'roomCorners', 'addedLamps']);

export { PARTS_PREFIX, ROOM_PARTS };
