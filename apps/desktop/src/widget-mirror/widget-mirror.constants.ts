/* @layer renderer-app @kind constants */
const MIRROR_SLICE = {
  tracker: 'rotp-tracker',
  session: 'rotp-session',
  sprites: 'rotp-sprites',
  names: 'rotp-names',
  path: 'rotp-path',
  told: 'rotp-told',
} as const;

const MIRRORED_WIDGETS: readonly string[] = ['checks', 'inventory'];

const MIRRORED_MODES: readonly string[] = ['local', 'online'];

export { MIRROR_SLICE, MIRRORED_MODES, MIRRORED_WIDGETS };
