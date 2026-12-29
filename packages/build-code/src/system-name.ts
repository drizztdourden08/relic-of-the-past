/* @layer packages @kind logic */
import { SYSTEM_OF_PLATFORM } from './build.constants';

const systemName = (platform: string, arch: string): string => `${SYSTEM_OF_PLATFORM[platform] ?? platform}-${arch}`;

export { systemName };
