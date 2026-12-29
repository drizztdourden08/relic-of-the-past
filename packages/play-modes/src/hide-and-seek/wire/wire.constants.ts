/* @layer package @kind constants */
const HIDE_MARK = 0x48;
const WIRE_VERSION = 1;
const HEAD_BYTES = 3;
const MESSAGE_CODE = { note: 1, piece: 2 } as const;
const MAX_NOTE_BYTES = 48 * 1024;
const MAX_EVENTS = 1000;
const MAX_TEXT = 96;

export { HEAD_BYTES, HIDE_MARK, MAX_EVENTS, MAX_NOTE_BYTES, MAX_TEXT, MESSAGE_CODE, WIRE_VERSION };
