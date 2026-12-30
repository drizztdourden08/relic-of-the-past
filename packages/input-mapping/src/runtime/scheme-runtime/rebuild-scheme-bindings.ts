/* @layer renderer-lib @kind logic */
import type { DeviceEntry } from '@drizztdourden08/brock-input';
import type { InputProfile } from '../../controls/devices/devices.type';
import { resolveCoreBindings, resolveModernBindings } from '../resolve-bindings';
import { publishBindings } from './publish-bindings';
import { reseedEdges } from './reseed-edges';
import { NO_MAPPINGS } from './scheme-runtime.constants';
import { schemeRuntime } from './scheme-runtime-state';

const sameResolution = (a: unknown, b: unknown): boolean =>
  a === b || (a != null && b != null && JSON.stringify(a) === JSON.stringify(b));

const rebuildSchemeBindings = (profile: InputProfile | null, devices: readonly DeviceEntry[]): void => {
  const nextCore = resolveCoreBindings(profile, devices);
  const coreMoved = !sameResolution(schemeRuntime.core, nextCore);
  if (coreMoved) schemeRuntime.core = nextCore;
  const next = resolveModernBindings(profile, devices);
  const mappings = profile?.mappings ?? NO_MAPPINGS;
  const bindingsMoved = !sameResolution(schemeRuntime.everyBinding, next);
  if (bindingsMoved || coreMoved) reseedEdges();
  if (!bindingsMoved && sameResolution(schemeRuntime.mappings, mappings)) return;
  schemeRuntime.everyBinding = next;
  schemeRuntime.mappings = mappings;
  publishBindings();
};

export { rebuildSchemeBindings };
