/* @layer renderer-components @kind types */
import type { FoundMod } from '@rotp/mods';
import type { ModStop } from '@app/stores/mods-store';

interface FoundModRowProps {
  mod: FoundMod;
  stop: ModStop | undefined;
  on: boolean;
  disabled: boolean;
  onToggle: (id: string, on: boolean) => void;
}

export type { FoundModRowProps };
