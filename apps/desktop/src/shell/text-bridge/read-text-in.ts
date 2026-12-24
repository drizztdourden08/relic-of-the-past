/* @layer renderer-app @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { textHolder } from './text-holder';

const readTextIn = <T>(resolve: (text: Text) => string, read: () => T): T => {
  const outer = textHolder.resolve;
  textHolder.resolve = resolve;
  try {
    return read();
  } finally {
    textHolder.resolve = outer;
  }
};

export { readTextIn };
