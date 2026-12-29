/* @layer shared-config @kind logic */
import { LOOPBACK_NAMES } from './guard.constants';

const loopbackHosts = (port: number): string[] => LOOPBACK_NAMES.map((name) => `${name}:${port}`);

export { loopbackHosts };
