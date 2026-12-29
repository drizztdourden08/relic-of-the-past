/* @layer renderer-hud @kind logic */
const known = new WeakMap<readonly string[], string>();

const hashOf = (rows: readonly string[]): string => {
  const text = rows.join('\n');
  const hash = [...text].reduce((sum, sign) => Math.imul(sum ^ (sign.codePointAt(0) ?? 0), 0x01000193) >>> 0, 0x811c9dc5);
  return `${text.length}:${hash.toString(36)}`;
};

const rowsId = (rows: readonly string[]): string => {
  const own = known.get(rows) ?? hashOf(rows);
  known.set(rows, own);
  return own;
};

export { rowsId };
