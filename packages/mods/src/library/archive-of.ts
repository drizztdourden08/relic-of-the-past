/* @layer packages @kind logic */
import { RMOD_EXTENSION } from '../archive/rmod.constants';
import { modFilesPath } from './mod-files-path';

const archiveOf = (id: string, version: string): string => modFilesPath(id, `${version}.${RMOD_EXTENSION}`);

export { archiveOf };
