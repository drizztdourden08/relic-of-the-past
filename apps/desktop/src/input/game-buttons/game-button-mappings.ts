/* @layer renderer-lib @kind logic */
import type { InputProfile } from '@rotp/input-mapping';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { schemeIconSource } from '../scheme-icon-source';
import type { ProfileMapping } from '../snes-button-glyph.type';
import { modernButtons } from './modern-buttons';

const gameButtonMappings = (profile: InputProfile | null): ProfileMapping[] => {
  const { scheme, bindings, assignments } = useControlSchemeStore.getState();
  if (scheme !== 'modern' || bindings === null) return profile?.mappings ?? [];
  const source = schemeIconSource(profile);
  return modernButtons(bindings, assignments).map((button) => ({ ...source, ...button }));
};

export { gameButtonMappings };
