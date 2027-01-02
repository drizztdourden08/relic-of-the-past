/* @layer packages @kind constants */
const TOPIC_TEXTS = import.meta.glob<string>('./topics/*.md', { eager: true, query: '?raw', import: 'default' });

const TOPIC_ORDER = [
  'start', 'levels', 'files', 'mod-json', 'settings', 'texts', 'app-js', 'pages', 'commands', 'hud-pieces', 'going-online',
  'rules', 'events', 'calls', 'lines', 'rooms', 'people', 'enemies', 'items', 'tables', 'numbers', 'content', 'colours', 'together', 'limits', 'not-possible', 'check-and-pack', 'try-it', 'messages', 'examples',
] as const;

export { TOPIC_ORDER, TOPIC_TEXTS };
