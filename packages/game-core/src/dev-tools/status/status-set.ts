/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from '../core-number-call';
import { devMemory } from '../dev-memory';
import type { DevCore } from '../dev-tools.type';
import { readStatus } from './read-status';
import { resolveStatus } from './resolve-status';
import { statusLookupError } from './status-lookup-error';
import { RULE_IGNORED } from './status.constants';
import type { StatusEntry, StatusSetOutcome } from './status.type';

const writeRaw = (core: DevCore, { offset, width, mask }: StatusEntry, value: number): void => {
  if (mask === undefined) {
    devMemory.write(core, { space: 'save', address: offset, width }, value);
    return;
  }
  const stored = devMemory.read(core, 'save', offset, width);
  devMemory.write(core, { space: 'save', address: offset, width }, value ? stored | mask : stored & ~mask);
};

const statusSet = (core: DevCore, name: string, value: number, raw = false): StatusSetOutcome => {
  const lookup = resolveStatus(name);
  if ('nearMatches' in lookup) {
    return {
      ok: false,
      via: 'none',
      error: statusLookupError(name, lookup),
      nearMatches: lookup.nearMatches,
    };
  }
  const { entry } = lookup;
  const before = readStatus(core, entry);
  const { rule } = entry;
  if (rule && !raw) {
    coreNumberCall(core, rule.exportName, ...rule.args(value));
    const after = readStatus(core, entry);
    const ignored = after.value === before.value && before.value !== value;
    return { ok: !ignored, via: 'rule', before, after, error: ignored ? RULE_IGNORED : undefined };
  }
  writeRaw(core, entry, value);
  return { ok: true, via: 'raw', before, after: readStatus(core, entry) };
};

export { statusSet };
