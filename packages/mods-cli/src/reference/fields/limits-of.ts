/* @layer packages @kind logic */
import { z } from 'zod';

const textLimits = (schema: z.ZodString): string[] => schema._def.checks.flatMap((check) => {
  if (check.kind === 'min') return ['not empty'];
  if (check.kind === 'max') return [`${check.value} letters at most`];
  return check.kind === 'regex' ? [`fits \`${check.regex.source}\``] : [];
});

const listLimits = ({ _def: { minLength, maxLength } }: z.ZodArray<z.ZodTypeAny>): string[] => [
  ...(minLength === null ? [] : [`${minLength.value} or more entries`]),
  ...(maxLength === null ? [] : [`${maxLength.value} entries at most`]),
];

const limitsOf = (schema: z.ZodTypeAny): string[] => {
  if (schema instanceof z.ZodString) return textLimits(schema);
  if (schema instanceof z.ZodArray) return [...listLimits(schema), ...limitsOf(schema.element)];
  if (schema instanceof z.ZodNumber) return schema.minValue === 0 ? ['above 0'] : [];
  return schema instanceof z.ZodRecord ? limitsOf(schema.keySchema).map((limit) => `each name ${limit}`) : [];
};

export { limitsOf };
