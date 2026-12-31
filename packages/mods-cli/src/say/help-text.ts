/* @layer packages @kind logic */
import { APP_VERSION } from '../facts/app-facts.constants';
import { KIND_ORDER } from '../kinds/kinds.constants';
import { HELP } from './help-text.constants';

const helpText = (): string => HELP.replace('{version}', APP_VERSION).replace('{kinds}', KIND_ORDER.join(', '));

export { helpText };
