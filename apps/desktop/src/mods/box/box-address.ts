/* @layer renderer-app @kind logic */
import { BOX_PAGE } from './box.constants';

const boxAddress = (): string => new URL(BOX_PAGE, window.location.href).href;

export { boxAddress };
