/* @layer renderer-app @kind logic */
import { streamerModeOn } from '@app/hooks/streamer-mode-on';

const shownPlayerOf = (player: string): string | undefined => (streamerModeOn() ? undefined : player);

export { shownPlayerOf };
