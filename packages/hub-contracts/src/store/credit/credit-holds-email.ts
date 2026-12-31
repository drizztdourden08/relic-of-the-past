/* @layer shared-store @kind logic */
import { holdsEmail } from '../../hub/names/holds-email';
import { isRecord } from '../../validation/is-record';

const authorOf = (holder: unknown): unknown =>
  (isRecord(holder) && isRecord(holder.basedOn) ? holder.basedOn.author : null);

const creditHoldsEmail = (manifest: unknown): boolean => {
  if (!isRecord(manifest)) return false;
  return [authorOf(manifest), authorOf(manifest.meta)].some((author) => typeof author === 'string' && holdsEmail(author));
};

export { creditHoldsEmail };
