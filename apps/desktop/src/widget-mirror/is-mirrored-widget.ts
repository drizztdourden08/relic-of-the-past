/* @layer renderer-app @kind logic */
import { MIRRORED_WIDGETS } from './widget-mirror.constants';

const isMirroredWidget = (id: string | null): boolean => id !== null && MIRRORED_WIDGETS.includes(id);

export { isMirroredWidget };
