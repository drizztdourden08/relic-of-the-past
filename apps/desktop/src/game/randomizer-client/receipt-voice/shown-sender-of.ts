/* @layer bridge-wasm @kind logic */
import { hiddenSenderOf } from '@rotp/randomizer';
import { streamerModeOn } from '@app/hooks/streamer-mode-on';
import { receiptVoiceState } from './receipt-voice-state';

const shownSenderOf = (name: string | null): string | null =>
  (name !== null && streamerModeOn() ? hiddenSenderOf(receiptVoiceState.current) : name);

export { shownSenderOf };
