/* @layer packages @kind logic */
import type { JsonReason } from './json-places.type';

class JsonFault extends Error {
  readonly reason: JsonReason;
  readonly at: number;

  constructor(reason: JsonReason, at: number) {
    super(reason);
    this.reason = reason;
    this.at = at;
  }
}

export { JsonFault };
