/* @layer renderer-components @kind logic */
import { NAME_BREAKS, NAME_EDGES, NAME_FALLBACK, NAME_PREFIX } from '../ManualSaveDialog.constants';

const slugOf = (text: string | null): string =>
  (text ?? '').trim().toLowerCase().replace(NAME_BREAKS, '-').replace(NAME_EDGES, '');

const defaultSaveName = (presetName: string | null, fileName: string | null): string =>
  `${NAME_PREFIX}${slugOf(presetName) || slugOf(fileName) || NAME_FALLBACK}`;

export { defaultSaveName };
