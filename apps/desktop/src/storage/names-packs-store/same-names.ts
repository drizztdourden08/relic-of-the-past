/* @layer renderer-lib @kind logic */
import type { NamePack } from '@rotp/languages';

const namesOf = ({ languages, declares, values }: NamePack): string => JSON.stringify([languages, declares, values]);

const sameNames = (a: NamePack, b: NamePack): boolean => namesOf(a) === namesOf(b);

export { sameNames };
