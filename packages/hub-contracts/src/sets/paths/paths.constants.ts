/* @layer shared-storage @kind constants */
const SET_FILES = {
  meta: 'set.json',
  dialogue: 'dialogue.json',
  text: 'text.json',
  variables: 'variables.json',
  screens: 'screens.json',
  license: 'LICENSE.txt',
  payloadDialogue: 'dialogue.txt',
  payloadMeta: 'meta.json',
} as const;

const ROM_FONT_FILES = {
  font: 'font.bin',
  fontWidth: 'font-width.bin',
} as const;

const NAMES_FILES = {
  names: 'names.json',
  license: 'LICENSE.txt',
} as const;

export { NAMES_FILES, ROM_FONT_FILES, SET_FILES };
