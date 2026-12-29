/* @layer renderer-other @kind logic */
import { ANDROID_SYSTEM, buildHash } from '@rotp/build-code';
import type { RunBuild } from '@rotp/run-record';
import { readNativeAppVersion } from '../../../api-shim/read-native-app-version';
import { PROGRAM_FILES } from './program-files.constants';

const readProgramBuild = async (): Promise<RunBuild> => {
  const version = await readNativeAppVersion();
  const { files, isDebug } = await PROGRAM_FILES.read();
  return { version, system: ANDROID_SYSTEM, hash: isDebug ? null : buildHash(files) };
};

export { readProgramBuild };
