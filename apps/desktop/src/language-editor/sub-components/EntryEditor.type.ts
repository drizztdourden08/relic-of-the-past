/* @layer renderer-components @kind types */
import type { GlossaryTerm, SetStructure, Token, LegacyVariable as Variable, GlyphMetrics, GlyphSheet, RowFit } from '@rotp/languages';
import type { LanguageConfig } from '@rotp/asset-extraction';

type EntryEditorProps = {
  tokens: Token[];
  rows: RowFit[];
  cfg: LanguageConfig;
  glossary: GlossaryTerm[];
  variables: Variable[];
  metrics: GlyphMetrics | null;
  sheet: GlyphSheet | null;
  structureMode: SetStructure;
  dirty: boolean;
  readOnly?: boolean;
  canUndo: boolean;
  canRedo: boolean;
  canReset: boolean;
  onChangeTokens: (tokens: Token[]) => void;
  onChangeStructureMode: (mode: SetStructure) => void;
  onUndo: () => void;
  onRedo: () => void;
  onReset: () => void;
  onSave: () => void;
  onCancel: () => void;
};

export type { EntryEditorProps };
