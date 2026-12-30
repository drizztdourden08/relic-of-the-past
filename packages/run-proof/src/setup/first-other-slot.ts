/* @layer shared-run @kind logic */
import type { ProofPart } from '../log/proof-log.type';
import { createBlobStore } from '../log/create-blob-store';
import { createCallReader } from './create-call-reader';
import { firstOtherLine } from './first-other-line';
import type { RaceSetupCalls } from './race-setup-calls.type';
import { setupValues } from './setup-values';

const firstOtherSlot = ({ calls, blobs, setupCalls, boot }: ProofPart, setup: RaceSetupCalls): string | null => {
  const line = firstOtherLine(boot.config, setup);
  if (line !== null) return `config ${line}`;
  const reader = createCallReader(setup.free, createBlobStore([]));
  const logged = setupValues(calls.slice(0, setupCalls), blobs, reader);
  const wanted = setupValues(setup.calls, setup.blobs, reader);
  return [...new Set([...logged.keys(), ...wanted.keys()])].find((slot) => logged.get(slot) !== wanted.get(slot)) ?? null;
};

export { firstOtherSlot };
