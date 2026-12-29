/* @layer electron-main @kind logic */
import { app } from 'electron';
import { systemName } from '@rotp/build-code';
import { hashProgram } from '@rotp/build-code/node';
import type { RunBuild } from '@rotp/run-record';
import { programFolder } from './program-folder';

const known: { build: Promise<RunBuild> | null } = { build: null };

const readBuild = async (): Promise<RunBuild> => {
  const build = { version: app.getVersion(), system: systemName(process.platform, process.arch) };
  if (!app.isPackaged) return { ...build, hash: null };
  const { hash } = await hashProgram(programFolder());
  return { ...build, hash };
};

const programBuild = (): Promise<RunBuild> => {
  known.build ??= readBuild();
  return known.build;
};

export { programBuild };
