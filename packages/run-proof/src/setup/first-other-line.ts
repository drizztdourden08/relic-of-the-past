/* @layer shared-run @kind logic */
import type { RaceSetupCalls } from './race-setup-calls.type';
import { configLines } from './config-lines';

const firstOtherLine = (logged: string, { config, freeLines }: RaceSetupCalls): string | null => {
  const here = configLines(logged);
  const wanted = configLines(config);
  const names = [...new Set([...here.keys(), ...wanted.keys()])];
  return names.find((name) => !freeLines.includes(name) && here.get(name) !== wanted.get(name)) ?? null;
};

export { firstOtherLine };
