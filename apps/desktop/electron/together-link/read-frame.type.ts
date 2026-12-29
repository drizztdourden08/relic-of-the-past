/* @layer electron-main @kind types */
/** One WebSocket frame; |size| is how many bytes of the input it took. */
interface Frame {
  opcode: number;
  payload: Buffer;
  size: number;
}

export type { Frame };
