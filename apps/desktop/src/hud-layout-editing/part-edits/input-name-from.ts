/* @layer renderer-components @kind logic */
const inputNameFrom = (text: string): string => {
  const [first = '', ...rest] = text.normalize('NFD').replace(/\p{M}+/gu, '').split(/[^A-Za-z0-9]+/).filter(Boolean);
  const joined = [first, ...rest.map((word) => word.charAt(0).toUpperCase() + word.slice(1))].join('');
  return joined.replace(/^[0-9]+/, '');
};

export { inputNameFrom };
