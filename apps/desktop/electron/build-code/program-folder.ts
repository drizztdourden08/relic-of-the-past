/* @layer electron-main @kind logic */
import { createRequire } from 'node:module';
import type { ProgramFolder } from '@rotp/build-code/node';

const originalFs = createRequire(import.meta.url)('original-fs') as ProgramFolder['fs'];

const programFolder = (): ProgramFolder => ({ root: process.resourcesPath, fs: originalFs });

export { programFolder };
