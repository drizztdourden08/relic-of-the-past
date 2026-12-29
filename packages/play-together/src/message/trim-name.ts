/* @layer shared-together @kind logic */
const UNSEEN = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu;

const trimName = (name: string, limit: number): string => {
  const encoder = new TextEncoder();
  let kept = '';
  let size = 0;
  for (const letter of name.replace(UNSEEN, '').trim()) {
    size += encoder.encode(letter).length;
    if (size > limit) break;
    kept += letter;
  }
  return kept;
};

export { trimName };
