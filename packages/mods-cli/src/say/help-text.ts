/* @layer packages @kind logic */
import { APP_VERSION } from '../facts/app-facts.constants';
import { KIND_ORDER } from '../kinds/kinds.constants';
import { LISTS } from '../list/lists.constants';
import { HELP } from './help-text.constants';

const helpText = (): string => HELP.replace('{version}', APP_VERSION).replace('{kinds}', KIND_ORDER.join(', ')).replace('{lists}', [...LISTS.keys()].join(', '));

export { helpText };
