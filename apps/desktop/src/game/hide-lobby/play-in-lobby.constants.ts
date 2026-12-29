/* @layer bridge-wasm @kind constants */
import type { RoomList } from '@rotp/play-together';

const NOTHING_SHARED: RoomList = { append: () => undefined, listen: () => undefined };

export { NOTHING_SHARED };
