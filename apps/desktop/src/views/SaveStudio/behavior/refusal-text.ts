/* @layer renderer-components @kind logic */
import type { WriteRefusal } from '@rotp/navigation';
import { REFUSAL_KEY_PREFIX } from '../SaveStudio.constants';
import { dynamicText } from './dynamic-text';

const refusalText = (refusal: WriteRefusal): string => dynamicText(`${REFUSAL_KEY_PREFIX}${refusal}`);

export { refusalText };
