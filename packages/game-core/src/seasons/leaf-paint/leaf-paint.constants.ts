/* @layer bridge-wasm @kind constants */
const DRAWN_ROWS: readonly string[] = [
  '0300 3230 0210 0000', '0000 0330 2221 0000', '0000 0000 0321 0000', '0030 0322 0121 0000',
  '0033 0322 1210 0000', '0000 3330 0221 0000', '0000 0000 3210 0000', '3300 2230 0121 0000',
  '0000 0320 0210 0000', '0000 0000 0320 0000', '0000 0000 0210 0000', '0000 0230 0120 0000',
  '0000 0330 3221 0000', '0000 0030 0221 0000', '0000 0000 0231 0000', '0000 3300 1223 0000',
  '0000 0230 2001 0110', '0000 0320 1002 0000', '0000 0210 0010 0000', '0000 0320 0012 0000',
];
const TONES: readonly (readonly [dark: string, middle: string, light: string])[] = [
  ['8a5c18', 'c98f28', 'e6b545'], ['84401a', 'c06a26', 'e08f3c'], ['6a2620', 'a03a2a', 'c65a3c'], ['5c3820', '8e5a2c', 'b07c42'],
  ['485a22', '6c8430', '90a646'], ['77602c', 'a88c44', 'cab568'], ['b8aeb8', 'e4dede', 'faf6f2'], ['b86a82', 'e096ac', 'f6c0cc'],
  ['743410', 'a85318', 'cc7830'], ['4e1826', '7e2838', 'a4424e'], ['42203e', '69365e', '8e5480'], ['4a2a18', '754628', '96643c'],
  ['5a4c24', '80703a', 'a29250'], ['5c4084', '9a78c4', 'c8b0e8'], ['7c2e62', 'c05a98', 'e898c8'], ['48787a', '88bcb4', 'c4ece0'],
  ['452c1a', '6e4a2a', '946a40'], ['94661e', 'd4a848', 'f0d080'], ['7c1c22', 'b42c2c', 'd8503c'], ['60401e', '8c6230', 'b48a4c'],
];
const CELL_STEPS = 4;
const BYTE = 255;
const HEX = 16;
const BODY_PARTS = 4;
const FEET = 64;
const RADIANS = Math.PI / 180;
const HIDDEN_SUN = { hour: 10.5, night: 0.2, lowest: 12 } as const;

export { BODY_PARTS, BYTE, CELL_STEPS, DRAWN_ROWS, FEET, HEX, HIDDEN_SUN, RADIANS, TONES };
