/* @layer renderer-components @kind logic */
import { isBag } from './is-bag';
import type { FieldBag } from './field-values.type';

const bagsOf = (value: unknown): readonly FieldBag[] => (Array.isArray(value) ? value.filter(isBag) : []);

export { bagsOf };
