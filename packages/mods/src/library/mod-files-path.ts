/* @layer packages @kind logic */
import { MOD_FILES_DIR } from './mod-library.constants';

const modFilesPath = (id: string, file?: string): string => [MOD_FILES_DIR, id, ...(file === undefined ? [] : [file])].join('/');

export { modFilesPath };
