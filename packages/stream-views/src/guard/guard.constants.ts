/* @layer shared-config @kind constants */
const LOOPBACK_NAMES = ['127.0.0.1', 'localhost'] as const;

const NETWORK_KEY_SHAPE = /^[A-Za-z0-9_-]{22}$/;

const MAPPED_PREFIX = '::ffff:';

const OCTET_SHAPE = /^\d{1,3}$/;

const PRIVATE_RANGES: readonly (readonly [number, number, number])[] = [
  [10, 0, 255], [172, 16, 31], [192, 168, 168], [169, 254, 254],
];

export { LOOPBACK_NAMES, MAPPED_PREFIX, NETWORK_KEY_SHAPE, OCTET_SHAPE, PRIVATE_RANGES };
