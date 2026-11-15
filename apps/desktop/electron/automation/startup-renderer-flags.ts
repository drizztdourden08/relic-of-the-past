/* @layer electron-main @kind logic */
import { createAutomationFlags } from '@drizztdourden08/brock-core';
import { STARTUP_SWITCH_FLAGS, STARTUP_VALUE_FLAGS } from './startup-flags.constants';

const startupRendererFlags = (argv: readonly string[]): string[] => {
  const flags = createAutomationFlags();
  const values = STARTUP_VALUE_FLAGS.flatMap((name) => {
    const value = flags.flagValue(`--${name}`, argv);
    return value ? [`--startup-${name}=${value}`] : [];
  });
  const switches = STARTUP_SWITCH_FLAGS.filter((name) => flags.hasFlag(`--${name}`, argv)).map((name) => `--startup-${name}`);
  return [...values, ...switches];
};

export { startupRendererFlags };
