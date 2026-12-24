/* @layer electron-main @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { mainText } from '../lib/main-text';
import { logToRenderer } from '../lib/renderer-log';

const orPackError = async <T>(text: Text, run: () => Promise<T>): Promise<T> => {
  try {
    return await run();
  } catch (err) {
    logToRenderer('error', 'error', `[Hookshop] ${err instanceof Error ? err.message : String(err)}`);
    throw new Error(mainText(text), { cause: err });
  }
};

export { orPackError };
