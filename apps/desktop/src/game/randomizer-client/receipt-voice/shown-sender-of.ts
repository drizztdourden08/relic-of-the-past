/* @layer bridge-wasm @kind logic */
import { streamerModeOn } from '@app/hooks/streamer-mode-on';

const shownSenderOf = (name: string | null): string | null | undefined => (name !== null && streamerModeOn() ? undefined : name);

export { shownSenderOf };
