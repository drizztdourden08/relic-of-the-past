/* @layer shared-game @kind constants */
const RESULT = { item: 0x80, bee: 0xfe, nothing: 0xff } as const;

const PRIZE_IDS = [
  'rupees-1', 'rupees-5', 'rupees-20', 'rupees-50', 'rupees-100', 'rupees-300', 'bombs-1', 'bombs-3', 'bombs-10',
  'arrows-1', 'arrows-10', 'heart', 'magic', 'bee', 'nothing',
] as const;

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
} as const satisfies Record<(typeof PRIZE_IDS)[number], number>;

export { PRIZE_IDS, PRIZE_RESULT, RESULT };
