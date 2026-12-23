/* @layer renderer-components @kind logic */
const isFormula = (value: unknown): value is { expr: string } =>
  typeof value === 'object' && value !== null && 'expr' in value && typeof value.expr === 'string';

const fieldText = (value: unknown): string => {
  if (typeof value === 'string') return value;
  if (isFormula(value)) return `=${value.expr}`;
  if (value === undefined) return '';
  return JSON.stringify(value);
};

export { fieldText };
