/* @layer shared-storage @kind constants */
const RHUD_EXTENSION = 'rhud';

const JSON_INDENT = 2;

const KiB = 1024;

const HUD_PACK_LIMITS = {
  entries: 600,
  manifestBytes: 256 * KiB,
  layoutBytes: 2048 * KiB,
  licenseBytes: 256 * KiB,
  pictureBytes: 1024 * KiB,
  unpackedBytes: 16 * 1024 * KiB,
} as const;

export { HUD_PACK_LIMITS, JSON_INDENT, RHUD_EXTENSION };
