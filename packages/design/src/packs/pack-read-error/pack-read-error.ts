/* @layer renderer-components @kind logic */
import type { PackReadReason } from './pack-read-error.type';

class PackReadError extends Error {
  readonly reason: PackReadReason;

  constructor(reason: PackReadReason) {
    super(reason);
    this.name = 'PackReadError';
    this.reason = reason;
  }
}

export { PackReadError };
