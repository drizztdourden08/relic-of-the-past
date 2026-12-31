/* @layer renderer-hud @kind logic */
import type { FilesView } from './file-select.type';

const heroPicture = ({ page, frame, pictures, runStep }: FilesView, file: number): string => {
  const runs = page === 'files' && file === frame.cursor && runStep !== undefined ? pictures.runs[file] : undefined;
  return runs?.[runStep ?? 0] ?? pictures.files[file] ?? '';
};

export { heroPicture };
