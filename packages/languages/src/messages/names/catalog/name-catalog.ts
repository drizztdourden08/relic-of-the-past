/* @layer shared-game @kind logic */
import type { NameDeclaration } from '../../variables/types';
import { BY_KEY, CATALOG } from './name-catalog.constants';

const all = (): NameDeclaration[] => CATALOG.map((declaration) => ({ ...declaration }));

const find = (key: string): NameDeclaration | null => BY_KEY.get(key) ?? null;

const nameCatalog = { all, find };

export { nameCatalog };
