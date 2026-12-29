/* @layer renderer-lib @kind logic */
import type { InputBinding } from '@rotp/game-data';
import { schemeRuntime } from '@rotp/input-mapping';
import { mappingIcon } from '../mapping-icon';
import { schemeIconSource } from '../scheme-icon-source';
import type { MappingSource } from '../snes-button-glyph.type';
import type { InputManager } from '../input-manager/input-manager';
import { SNES_OF_VERB } from './pad-verbs.constants';
import type { PadVerb, VerbControl } from './pad-verbs.type';

const boundTo = (manager: InputManager, verb: PadVerb): { binding: InputBinding; source: MappingSource } | null => {
  const profile = manager.getProfile();
  const { scheme, bindings } = schemeRuntime;
  if (scheme === 'modern' && bindings !== null) return { binding: bindings.core[verb], source: schemeIconSource(profile) };
  const mapping = profile?.mappings.find(({ snesButton, binding }) => snesButton === SNES_OF_VERB[verb] && binding.type !== 'none');
  return mapping === undefined ? null : { binding: mapping.binding, source: mapping };
};

const verbControl = (manager: InputManager, verb: PadVerb): VerbControl | null => {
  const bound = boundTo(manager, verb);
  if (bound === null || bound.binding.type === 'none') return null;
  const { binding, source } = bound;
  return { binding, icon: binding.type === 'keyboard' ? null : mappingIcon(source, binding, manager.getDevices()) };
};

export { verbControl };
