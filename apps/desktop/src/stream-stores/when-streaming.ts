/* @layer renderer-lib @kind logic */
import { streamerModeOn } from '@app/hooks/streamer-mode-on';

const whenStreaming = <D, R extends object>(mask: (data: D) => R) => (data: D): Partial<R> => (streamerModeOn() ? mask(data) : {});

export { whenStreaming };
