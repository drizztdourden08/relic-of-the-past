/* @layer packages @kind logic */
const lineOfPath = (lines: ReadonlyMap<string, number>, path: string): number | undefined => {
  const parts = path.split('.');
  while (parts.length > 0) {
    const line = lines.get(parts.join('.'));
    if (line !== undefined) return line;
    parts.pop();
  }
  return lines.get('');
};

export { lineOfPath };
