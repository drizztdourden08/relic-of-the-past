/* @layer renderer-components @kind logic */
const settingText = (value: unknown): string => {
  if (value === undefined || value === null) return '';
  return typeof value === 'string' ? value : JSON.stringify(value);
};

export { settingText };
