/* @layer packages @kind logic */
const fits = (rule: string, host: string): boolean => (rule.startsWith('*.') ? host.endsWith(rule.slice(1)) : host === rule);

const mayReach = (granted: readonly string[], host: string): boolean =>
  granted.includes('net.any') || granted.some((key) => key.startsWith('net:') && fits(key.slice('net:'.length), host));

export { mayReach };
