/* @layer renderer-components @kind logic */
const matcherOf = (needle: string): RegExp | null => {
  const words = needle.trim().split(/\s+/).filter((word) => word.length > 0);
  if (words.length === 0) return null;
  const escaped = words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return new RegExp(`(${escaped.join('\\s+')})`, 'giu');
};

const splitByMatch = (text: string, needle: string): string[] => {
  const matcher = matcherOf(needle);
  return matcher === null ? [text] : text.split(matcher);
};

export { splitByMatch };
