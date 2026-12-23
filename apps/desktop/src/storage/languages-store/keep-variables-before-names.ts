/* @layer renderer-lib @kind logic */
import { SET_FILES } from '@rotp/hub-contracts';
import { setDir } from '@rotp/languages';
import { platformFiles } from '../platform-files';
import { BEFORE_NAMES_FILE } from './languages-store.constants';

const settled = new Set<string>();

const holdsNameRows = (raw: string): boolean => {
  try {
    const rows: unknown = JSON.parse(raw);
    return Array.isArray(rows)
      && rows.some((row) => typeof row === 'object' && row !== null && (row as { kind?: unknown }).kind === 'name');
  } catch {
    return false;
  }
};

const keepVariablesBeforeNames = async (id: string): Promise<void> => {
  if (settled.has(id)) return;
  const files = platformFiles();
  const copyPath = `${setDir(id)}/${BEFORE_NAMES_FILE}`;
  const raw = await files.readText(`${setDir(id)}/${SET_FILES.variables}`);
  if (raw !== null && !holdsNameRows(raw) && !(await files.exists(copyPath))) {
    await files.writeText(copyPath, raw);
  }
  settled.add(id);
};

export { keepVariablesBeforeNames };
