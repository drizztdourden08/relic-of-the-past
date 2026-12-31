/* @layer packages @kind logic */
import { z } from 'zod';

const typeOf = (schema: z.ZodTypeAny): string => {
  if (schema instanceof z.ZodLiteral) return `always \`${JSON.stringify(schema.value)}\``;
  if (schema instanceof z.ZodEnum) return `one of ${(schema.options as string[]).map((one) => `\`"${one}"\``).join(', ')}`;
  if (schema instanceof z.ZodArray) return `list of ${typeOf(schema.element as z.ZodTypeAny).replace(/^(text|number|object)$/, '$1s')}`;
  if (schema instanceof z.ZodUnion) return (schema.options as z.ZodTypeAny[]).map(typeOf).join(' or ');
  if (schema instanceof z.ZodRecord) return `object of names, each ${typeOf(schema.valueSchema as z.ZodTypeAny)}`;
  if (schema instanceof z.ZodString) return 'text';
  if (schema instanceof z.ZodNumber) return 'number';
  return schema instanceof z.ZodBoolean ? '`true` or `false`' : 'object';
};

export { typeOf };
