/* @layer electron-main @kind logic */
import { join } from 'path';
import { is } from '@electron-toolkit/utils';

const getDataPath = (): string =>
  join(__dirname, '..', ...(is.dev ? ['..', 'public'] : ['renderer']), 'data', 'shadow-casting.json');

export { getDataPath };
