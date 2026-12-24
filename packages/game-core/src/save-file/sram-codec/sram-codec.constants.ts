/* @layer bridge-wasm @kind constants */
import type { SramSlot } from './sram-codec.type';

const CHECKSUM_OFFSET = 0x4fe;
const MARKER_OFFSET = 0x3e5;
const FILE_MARKER = 0x55aa;
const BANK_BASE = 0x1e00;
const BANK_STRIDE = 0x40;
const SRAM_SLOTS: readonly SramSlot[] = [0, 1, 2];

export { BANK_BASE, BANK_STRIDE, CHECKSUM_OFFSET, FILE_MARKER, MARKER_OFFSET, SRAM_SLOTS };
