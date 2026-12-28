/* @layer renderer-app @kind logic */
const applied = new Map<string, string>();

const applyWhenNew = (name: string, value: unknown, apply: () => void): void => {
  const text = JSON.stringify(value) ?? '';
  if (applied.get(name) === text) return;
  applied.set(name, text);
  apply();
};

export { applyWhenNew };
