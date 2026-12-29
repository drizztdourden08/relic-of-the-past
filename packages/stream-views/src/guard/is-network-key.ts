/* @layer shared-config @kind logic */
import { NETWORK_KEY_SHAPE } from './guard.constants';

const isNetworkKey = (value: unknown): value is string => typeof value === 'string' && NETWORK_KEY_SHAPE.test(value);

export { isNetworkKey };
