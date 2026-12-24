/* @layer renderer-app @kind constants */
import type { MarkRefusal } from '@rotp/randomizer';

const MARK_REFUSAL_REASONS: Readonly<Record<MarkRefusal, string>> = {
  'no-detection': 'the record carries no detection to write back',
  'room-flag': 'its room flag is not a chest slot the console can open',
  counter: 'its completion is a counter, which the console will not fake',
  'no-key': 'its completion bit has no key in the record',
  'no-mask': 'its completion is a save byte the console has no mask for',
  'flag-mismatch': 'its flag byte and its detection disagree in the record',
};

export { MARK_REFUSAL_REASONS };
