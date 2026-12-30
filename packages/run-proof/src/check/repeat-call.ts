/* @layer shared-run @kind logic */
import { callCore } from '../core/call-core';
import type { ProofCore } from '../core/proof-core.type';
import type { ProofCall } from '../log/proof-log.type';

const repeatCall = (core: ProofCore, call: ProofCall, blobs: readonly Uint8Array[]): void => {
  const { name, returns, types, args, data, fixed } = call;
  const bytesOf = (id: number): Uint8Array => blobs[id] ?? new Uint8Array();
  if (name === 'writeFile') {
    core.FS.writeFile(String(args[0]), bytesOf(data[0]?.[1] ?? -1));
    return;
  }
  fixed.forEach(([at, id]) => { core.HEAPU8.set(bytesOf(id), at); });
  const given: unknown[] = [...args];
  const lent = data.flatMap(([arg, id]) => {
    const bytes = bytesOf(id);
    if (types[arg] === 'array') { given[arg] = bytes; return []; }
    const at = callCore(core, 'malloc', bytes.length);
    core.HEAPU8.set(bytes, at);
    given[arg] = at;
    return [at];
  });
  core.ccall(name, returns, types, given);
  lent.forEach((at) => { callCore(core, 'free', at); });
};

export { repeatCall };
