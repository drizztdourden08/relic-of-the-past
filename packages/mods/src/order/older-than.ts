/* @layer packages @kind logic */
const olderThan = (version: string, wanted: string): boolean => {
  const [have, need] = [version, wanted].map((one) => one.split('.').map(Number));
  const at = need?.findIndex((part, index) => part !== have?.[index]) ?? -1;
  return at >= 0 && (have?.[at] ?? 0) < (need?.[at] ?? 0);
};

export { olderThan };
