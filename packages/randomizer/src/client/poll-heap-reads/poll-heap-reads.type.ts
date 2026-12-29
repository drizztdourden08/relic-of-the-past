/* @layer bridge-wasm @kind types */
interface HeapReads {
  roomWord: (roomId: number) => number;
  owByte: (owScreen: number) => number;
  progByte: (bufferIndex: number) => number;
}

interface RoomWordSource {
  heap: Uint8Array;
  roomPtr: number;
  livePtr: number;
  palacePtr: number;
}

export type { HeapReads, RoomWordSource };
