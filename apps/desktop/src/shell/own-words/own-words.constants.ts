/* @layer renderer-app @kind constants */
import type { Layer } from '@drizztdourden08/brock-core/i18n';

const OWN_WORDS: Layer = {
  locale: 'en',
  namespace: 'randomizer',
  kind: 'app',
  messages: {
    'probe.closed': 'The room does not answer. Is its server running?',
    'probe.timed-out': 'The room did not answer within {seconds} seconds. Is its server running?',
    'probe.slot-closed': 'The room closed the connection before it answered. Try again in a moment.',
    'probe.slot-timed-out': 'The room did not answer within {seconds} seconds. Try again in a moment.',
  },
};

export { OWN_WORDS };
