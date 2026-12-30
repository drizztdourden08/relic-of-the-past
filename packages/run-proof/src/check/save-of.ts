/* @layer shared-run @kind logic */
import { hashOfBytes } from '../log/hash-of-bytes';
import type { ProofPart } from '../log/proof-log.type';

const saveOf = ({ blobs, boot: { save } }: ProofPart): number | null => {
  const bytes = save === null ? undefined : blobs[save];
  return bytes === undefined ? null : hashOfBytes(bytes);
};

export { saveOf };
