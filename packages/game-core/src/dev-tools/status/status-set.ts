/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from '../core-number-call';
import { devMemory } from '../dev-memory';
import type { DevCore } from '../dev-tools.type';
import { readStatus } from './read-status';
import { resolveStatus } from './resolve-status';
import type { StatusEntry, StatusSetOutcome } from './status.type';

const RULE_IGNORED =
  'the game-side rule left the value as it was: the cheats gate is closed for this core, or the value is out of range. '
  + 'Turn the cheats on for the profile (in a headless core, gate word 3), or pass raw to write the byte itself';

const writeRaw = (core: DevCore, { offset, width, mask }: StatusEntry, value: number): void => {
  if (mask === undefined) {
    devMemory.write(core, 'save', offset, value, width);
    return;
  }
  const stored = devMemory.read(core, 'save', offset, width);
  devMemory.write(core, 'save', offset, value ? stored | mask : stored & ~mask, width);
};

/**
 * Sets a status by name. A status with linked effects (health, rupees, items, gear,
 * bottles, keys) goes through the game-side setter the cheat console uses, which clamps
 * the value and redoes what depends on it; `raw` writes the byte itself for a bug
 * reproduction. The outcome carries the value before and after, read back from the save
 * block, so the caller sees what the game kept.
 */
const statusSet = (core: DevCore, name: string, value: number, raw = false): StatusSetOutcome => {
  const lookup = resolveStatus(name);
  if ('nearMatches' in lookup) {
    return {
      ok: false,
      via: 'none',
      error: `no status is called '${name}': use one of the near matches`,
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
