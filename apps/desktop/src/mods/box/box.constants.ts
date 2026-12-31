/* @layer renderer-app @kind constants */
const BOX_PAGE = 'mod-box/index.html';
const BOX_SANDBOX = 'allow-scripts';
const PING_EVERY_MS = 2_000;
const SILENT_AFTER_MS = 10_000;

const LOOK_TOKENS = [
  '--c-bg', '--c-surface', '--c-sunken', '--c-field', '--c-border', '--c-border-strong', '--c-text', '--c-text-dim', '--c-text-faint',
  '--c-primary', '--c-primary-bright', '--c-on-primary', '--c-secondary', '--c-danger', '--c-success', '--c-warning', '--c-focus',
  '--font-sans', '--font-title', '--font-mono', '--radius-sm', '--radius-md', '--space-xs', '--space-sm', '--space-md', '--space-lg',
  '--text-xs', '--text-sm', '--text-base', '--text-md', '--text-lg',
] as const;

export { BOX_PAGE, BOX_SANDBOX, LOOK_TOKENS, PING_EVERY_MS, SILENT_AFTER_MS };
