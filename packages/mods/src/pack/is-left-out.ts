/* @layer packages @kind logic */
import { RMOD_EXTENSION } from '../archive/rmod.constants';
import { LEFT_OUT_FILES, LEFT_OUT_FOLDERS } from './left-out.constants';

const isLeftOut = (path: string): boolean => {
  const [first = ''] = path.split('/');
  return path.split('/').some((part) => part.startsWith('.')) || (path.includes('/') && LEFT_OUT_FOLDERS.has(first))
    || LEFT_OUT_FILES.has(path) || path.endsWith(`.${RMOD_EXTENSION}`);
};

export { isLeftOut };
