/* @layer shared-game @kind constants */
const RESULT = { item: 0x80, bee: 0xfe, nothing: 0xff } as const;

const PRIZE_RESULT = {
  'rupees-1': 0x34,
  'rupees-5': 0x35,
  'rupees-20': 0x36,
  'rupees-50': 0x41,
  'rupees-100': 0x40,
  'rupees-300': 0x46,
  'bombs-1': 0x27,
  'bombs-3': 0x28,
  'bombs-10': 0x31,
  'arrows-1': 0x43,
  'arrows-10': 0x44,
  heart: 0x42,
  magic: 0x45,
  bee: RESULT.bee,
  nothing: RESULT.nothing,
} as const;

export { PRIZE_RESULT, RESULT };
