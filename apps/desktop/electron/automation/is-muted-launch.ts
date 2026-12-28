/* @layer electron-main @kind logic */
import { rotpAutomationFlags } from './rotp-automation-flags';

const isMutedLaunch = (argv: readonly string[] = process.argv): boolean =>
  argv.includes('--muted') || (rotpAutomationFlags.isHeadlessLaunch(argv) && !argv.includes('--sound'));

export { isMutedLaunch };
