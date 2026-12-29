/* @layer renderer-lib @kind logic */
import type { DetectedDevice, InputProfile, ButtonGlyph } from '@rotp/input-mapping';
import type { SnesButton } from '@rotp/game-data';
import { getBindingIconUrl } from '@app/input/binding-display/get-binding-icon-url';
import { getBindingLabel } from '@rotp/input-mapping';
import { getSnesIconUrl } from '@app/input/button-icons/get-snes-icon-url';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { translateKeyLabel } from '@app/input/key-label';
import { mappingIcon } from './mapping-icon';

const snesButtonGlyph = (profile: Pick<InputProfile, 'mappings'> | null, snes: SnesButton, devices: DetectedDevice[], t: I18n['t']): ButtonGlyph => {
  const mapping = profile?.mappings.find((m) => m.snesButton === snes);
  const binding = mapping?.binding;
  if (!mapping || !binding || binding.type === 'none') return { src: getSnesIconUrl(snes), label: snes };
  if (binding.type === 'keyboard') return { src: getBindingIconUrl(binding), label: translateKeyLabel(getBindingLabel(binding), t) };
  const icon = mappingIcon(mapping, binding, devices);
  return { src: getBindingIconUrl(binding, icon), label: getBindingLabel(binding, icon) };
};

export { snesButtonGlyph };
export type { ButtonGlyph };
