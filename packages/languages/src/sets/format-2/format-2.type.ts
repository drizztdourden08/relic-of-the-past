/* @layer shared-storage @kind types */
import type {
  GlossaryTerm, LegacyVariable, NameTable, SetNameVariable, SetStructure,
} from '../../messages';

type SetContent = {
  variables: LegacyVariable[];
  nameVariables?: SetNameVariable[];
  structure: SetStructure;
  glossary: GlossaryTerm[];
  names: NameTable;
};

export type { SetContent };
