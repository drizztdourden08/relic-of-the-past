/* @layer electron-main @kind constants */
const TOGETHER_FLAG = '--play-together';
const LOCAL_HOST = '127.0.0.1';
const WEBSOCKET_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';

const OPCODE = { binary: 2, close: 8 } as const;
const MASK_BYTES = 4;
const LENGTH_16 = 126;
const LENGTH_64 = 127;
const MAX_FRAME_BYTES = 80 * 1024;

const NOTE = { message: 0, joined: 1, left: 2 } as const;
const TO_ALL = 0xff;
const MAX_MEMBERS = 8;

export { LENGTH_16, LENGTH_64, LOCAL_HOST, MASK_BYTES, MAX_FRAME_BYTES, MAX_MEMBERS, NOTE, OPCODE, TO_ALL, TOGETHER_FLAG, WEBSOCKET_GUID };
