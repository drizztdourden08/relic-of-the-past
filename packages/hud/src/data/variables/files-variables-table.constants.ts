/* @layer shared-hud @kind constants */
import type { HudVariableDef } from './variables.type';

const FILES_ENTRY_VARIABLES: readonly HudVariableDef[] = [
  { name: 'file_number', note: { key: 'hud:variable.file-number.note' } },
  { name: 'file_hearts', note: { key: 'hud:variable.file-hearts.note' } },
  { name: 'file_line', note: { key: 'hud:variable.file-line.note' } },
  { name: 'chosen', note: { key: 'hud:variable.chosen.note' } },
  { name: 'target', note: { key: 'hud:variable.target.note' } },
  { name: 'letter_x', note: { key: 'hud:variable.letter-x.note' } },
  { name: 'letter_y', note: { key: 'hud:variable.letter-y.note' } },
  { name: 'letter_wide', note: { key: 'hud:variable.letter-wide.note' } },
  { name: 'letter_kind', note: { key: 'hud:variable.letter-kind.note' } },
];

const FILES_PAGE_VARIABLES: readonly HudVariableDef[] = [
  { name: 'cursor_line', note: { key: 'hud:variable.cursor-line.note' } },
  { name: 'file_asked', note: { key: 'hud:variable.file-asked.note' } },
  { name: 'file_target', note: { key: 'hud:variable.file-target.note' } },
  { name: 'target_owned', note: { key: 'hud:variable.target-owned.note' } },
  { name: 'asks_saved', note: { key: 'hud:variable.asks-saved.note' } },
  { name: 'asks_new_game', note: { key: 'hud:variable.asks-new-game.note' } },
  { name: 'view_wide', note: { key: 'hud:variable.view-wide.note' } },
  { name: 'view_tall', note: { key: 'hud:variable.view-tall.note' } },
  { name: 'letters_wide', note: { key: 'hud:variable.letters-wide.note' } },
  { name: 'letters_tall', note: { key: 'hud:variable.letters-tall.note' } },
  { name: 'letter_page', note: { key: 'hud:variable.letter-page.note' } },
  { name: 'letter_pages', note: { key: 'hud:variable.letter-pages.note' } },
];

const FILES_ENTRY_NUMBERS: Readonly<Record<string, number>> = Object.fromEntries(FILES_ENTRY_VARIABLES.map(({ name }) => [name, 0]));

const NO_FILES_PAGE: Readonly<Record<string, number>> = Object.fromEntries(FILES_PAGE_VARIABLES.map(({ name }) => [name, 0]));

export { FILES_ENTRY_NUMBERS, FILES_ENTRY_VARIABLES, FILES_PAGE_VARIABLES, NO_FILES_PAGE };
