/* @layer renderer-components @kind constants */
import arrowLeftIcon from '@iconify-icons/lucide/arrow-left';
import redoIcon from '@iconify-icons/lucide/redo-2';
import undoIcon from '@iconify-icons/lucide/undo-2';

const TITLE_BAR_ICONS = { back: arrowLeftIcon, undo: undoIcon, redo: redoIcon } as const;
const TITLE_BAR_ICON_SIZE = 16;

export { TITLE_BAR_ICONS, TITLE_BAR_ICON_SIZE };
