/* @layer renderer-other @kind constants */
import { registerPlugin } from '@capacitor/core';
import type { ProgramFilesPlugin } from './program-files.type';

const PROGRAM_FILES = registerPlugin<ProgramFilesPlugin>('ProgramFiles');

const KEPT_LISTS_PATH = 'config/official-builds.json';

export { KEPT_LISTS_PATH, PROGRAM_FILES };
