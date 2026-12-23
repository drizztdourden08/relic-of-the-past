/* @layer renderer-lib @kind logic */
import { REBUILD_QUIET_MS } from './rebuild-soon.constants';
import { rebuildRoms } from './rebuild-roms';

const due = new Set<string>();
let timer: ReturnType<typeof setTimeout> | undefined;

const rebuildDue = (): void => {
  const romFiles = [...due];
  due.clear();
  void rebuildRoms(romFiles);
};

const rebuildSoon = (romFiles: readonly string[]): void => {
  if (romFiles.length === 0) return;
  romFiles.forEach((romFile) => due.add(romFile));
  clearTimeout(timer);
  timer = setTimeout(rebuildDue, REBUILD_QUIET_MS);
};

export { rebuildSoon };
