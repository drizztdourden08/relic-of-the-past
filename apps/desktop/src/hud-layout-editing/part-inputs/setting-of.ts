/* @layer renderer-components @kind logic */
const settingOf = (text: string): unknown => {
  const trimmed = text.trim();
  if (trimmed === '') return undefined;
  try {
    return JSON.parse(trimmed);
  } catch {
    return trimmed;
  }
};

export { settingOf };
