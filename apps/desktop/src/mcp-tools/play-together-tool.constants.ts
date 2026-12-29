/* @layer renderer-app @kind constants */
const TOGETHER_ACTIONS = [
  { value: 'join', label: 'join, or join again under another name' },
  { value: 'leave', label: 'leave' },
  { value: 'read', label: 'only read' },
] as const;

const SHARE_OPTIONS = [
  { value: 'everything', label: 'everything' },
  { value: 'items', label: 'items and hearts' },
  { value: 'see', label: 'nothing, the players only see each other' },
] as const;

const NOT_OFFERED = 'start the app with --play-together=<name> in a development build';

export { NOT_OFFERED, SHARE_OPTIONS, TOGETHER_ACTIONS };
