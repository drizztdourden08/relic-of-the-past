/* @layer renderer-lib @kind logic */
const hostSystem = (): [string, string] => {
  const agent = globalThis.navigator.userAgent;
  const arch = /arm64|aarch64/i.test(agent) ? 'arm64' : 'x64';
  if (/android/i.test(agent)) return ['android', arch];
  if (/windows/i.test(agent)) return ['win32', arch];
  return [/mac os/i.test(agent) ? 'darwin' : 'linux', arch];
};

export { hostSystem };
