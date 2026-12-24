/* @layer renderer-components @kind types */
import type { HudInputKind, HudInputValue, HudPartInput } from '@rotp/hud';
import type { FieldSurroundings } from './SchemaFields';

interface PartInputEditorProps extends FieldSurroundings {
  name: string;
  input: HudPartInput;
  starter: HudInputValue;
  taken: readonly string[];
  isBound: boolean;
  onRename: (next: string) => void;
  onKind: (kind: HudInputKind) => void;
  onDefault: (value: HudInputValue | undefined) => void;
  onRemove: () => void;
}

export type { PartInputEditorProps };
