/* @layer electron-main @kind types */
interface Frame {
  opcode: number;
  payload: Buffer;
  size: number;
}

export type { Frame };
