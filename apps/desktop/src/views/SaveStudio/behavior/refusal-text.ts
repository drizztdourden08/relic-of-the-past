/* @layer renderer-components @kind logic */
import type { WriteRefusal } from '@rotp/navigation';
import { dynamicText } from './dynamic-text';

const REFUSAL_KEY_PREFIX = 'save-studio-checks:refusal.';

const refusalText = (refusal: WriteRefusal): string => dynamicText(`${REFUSAL_KEY_PREFIX}${refusal}`);

export { refusalText };
