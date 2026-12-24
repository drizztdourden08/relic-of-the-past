/* @layer bridge-wasm @kind constants */
import { ledgerWrites } from './ledger-writes';
import { overworldBitWrites } from './overworld-bit-writes';
import { progressWrites } from './progress-writes';
import { roomBitWrites } from './room-bit-writes';
import type { FactWriter } from './write-plan.type';

const FACT_WRITERS: readonly FactWriter[] = [roomBitWrites, overworldBitWrites, progressWrites, ledgerWrites];

export { FACT_WRITERS };
