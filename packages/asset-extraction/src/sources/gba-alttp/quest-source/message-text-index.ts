/* @layer shared-asset-extraction @kind logic */
import { TEXT_COUNT } from '../text-source/text-source.constants';
import { MESSAGE_CODE_BIAS } from './quest-source.constants';

const messageTextIndex = (code: number): number => {
  const index = code - MESSAGE_CODE_BIAS;
  if (index < 0 || index >= TEXT_COUNT) throw new Error(`Message code 0x${code.toString(16)} names no dialogue entry`);
  return index;
};

export { messageTextIndex };
