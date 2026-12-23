/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { LegacyVariable, SetNameVariable } from '../../messages';
import { nameTablesFromVariables } from '../../messages';
import { readJson } from '@drizztdourden08/brock-core';
import { variablesPath } from '../paths';
import { asStructure } from './as-structure';
import type { SetContent } from './format-2.type';
import type { StoredRow } from './read-content.type';
import { readHeader } from './read-header';

const isNameRow = (row: StoredRow): row is SetNameVariable => row.kind === 'name';

const readContent = async (files: FileStore, id: string): Promise<SetContent> => {
  const header = await readHeader(files, id);
  const rows = await readJson<StoredRow[]>(files, variablesPath(id), []);
  const nameVariables = rows.filter(isNameRow);
  const variables = rows.filter((row): row is LegacyVariable => !isNameRow(row));

  return {
    variables,
    ...(nameVariables.length > 0 ? { nameVariables } : {}),
    structure: asStructure(header.structure),
    ...nameTablesFromVariables(variables),
  };
};

export { readContent };
