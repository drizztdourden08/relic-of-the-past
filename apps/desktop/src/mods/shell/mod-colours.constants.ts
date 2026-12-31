/* @layer renderer-app @kind constants */
const COLOUR_TOKENS = {
  primary: '--p-primary',
  secondary: '--p-secondary',
  tertiary: '--p-tertiary',
  'gradient-from': '--p-gradient-dark-from',
  'gradient-to': '--p-gradient-dark-to',
} as const;
const ON_COLOUR_TOKENS: Readonly<Record<string, string>> = { primary: '--p-on-primary', secondary: '--p-on-secondary' };
const DARK_TEXT_FROM = 0.18;

export { COLOUR_TOKENS, DARK_TEXT_FROM, ON_COLOUR_TOKENS };
