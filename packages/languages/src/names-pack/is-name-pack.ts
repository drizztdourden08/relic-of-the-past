/* @layer shared-storage @kind logic */
import type { NamePack } from './names-pack.type';
import { validateNamesPack } from './validate-names-pack';

const isNamePack = (value: unknown): value is NamePack => validateNamesPack(value).length === 0;

export { isNamePack };
