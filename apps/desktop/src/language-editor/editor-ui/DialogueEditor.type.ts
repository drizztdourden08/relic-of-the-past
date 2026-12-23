/* @layer renderer-components @kind types */
import type { GlossaryTerm, GlyphMetrics, GlyphSheet, SetStructure, Token, LegacyVariable as Variable } from '@rotp/languages';
import type { LanguageConfig } from '@rotp/asset-extraction';

type DialogueEditorProps = {
  tokens: Token[];
  cfg: LanguageConfig;
  glossary: GlossaryTerm[];
  variables: Variable[];
  metrics: GlyphMetrics | null;
  sheet: GlyphSheet | null;
  structureMode: SetStructure;
  readOnly?: boolean;
  canUndo: boolean;
  canRedo: boolean;
  onChange: (tokens: Token[]) => void;
  onUndo: () => void;
  onRedo: () => void;
  onChangeStructureMode: (mode: SetStructure) => void;
};

export type { DialogueEditorProps };
