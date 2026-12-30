/* @layer shared-run @kind logic */
const configLines = (config: string): Map<string, string> => new Map(config.split('\n').flatMap((line): [string, string][] => {
  const at = line.indexOf('=');
  return at < 0 ? [] : [[line.slice(0, at).trim(), line.slice(at + 1).trim()]];
}));

export { configLines };
