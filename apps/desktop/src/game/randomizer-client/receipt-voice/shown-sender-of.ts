/* @layer bridge-wasm @kind logic */
import { streamerModeOn } from '@app/hooks/streamer-mode-on';

const shownSenderOf = <Name extends string | null>(name: Name): Name | undefined => (name !== null && streamerModeOn() ? undefined : name);

export { shownSenderOf };
