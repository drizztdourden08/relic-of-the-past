/* @layer renderer-components @kind logic */
import { resolveModernBindings } from '@rotp/input-mapping';
import { DEFAULT_LAYOUT } from '@rotp/hud';
import type { DeviceEntry } from '@drizztdourden08/brock-input';
import type { InputProfile } from '@rotp/input-mapping';
import type { EditorScheme } from './editor-schemes.type';

const schemesOfProfile = (profile: InputProfile, devices: readonly DeviceEntry[]): EditorScheme[] => {
  const bindings = resolveModernBindings(profile, devices);
  if (!bindings) return [];
  return [{
    id: profile.id,
    name: profile.name,
    deviceType: profile.deviceType,
    core: bindings.core,
    slots: bindings.slots,
    layoutId: bindings.layoutId ?? DEFAULT_LAYOUT.id,
  }];
};

export { schemesOfProfile };
