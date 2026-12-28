/* @layer renderer-components @kind logic */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import { FAULT_KEYS } from '../StreamViews.constants';
import type { PreviewFacts } from '../StreamViews.type';

const waitingNoteOf = ({ phase, fault }: PreviewFacts): MessageKey | null => {
  if (phase === 'error') return FAULT_KEYS[fault ?? 'server-stopped'];
  if (phase === 'starting') return 'stream-views:preview.starting';
  return phase === 'off' ? 'stream-views:preview.off' : null;
};

const previewNoteOf = (facts: PreviewFacts): MessageKey | null => {
  const { sound, soundToStream, on } = facts;
  if (sound && !soundToStream) return 'stream-views:preview.sound-off';
  const waiting = waitingNoteOf(facts);
  if (waiting !== null) return waiting;
  if (!on) return 'stream-views:preview.route-off';
  return sound ? 'stream-views:preview.sound' : null;
};

export { previewNoteOf };
