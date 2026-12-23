/* @layer renderer-lib @kind logic */
import { setDir } from '@rotp/languages';
import { KEPT_COPY_FILE } from './languages-store.constants';

const keptCopyPath = (id: string): string => `${setDir(id)}/${KEPT_COPY_FILE}`;

export { keptCopyPath };
