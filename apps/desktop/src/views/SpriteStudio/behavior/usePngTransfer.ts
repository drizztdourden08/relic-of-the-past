/* @layer renderer-hooks @kind logic */
import { useCallback, useState } from 'react';
import { getPlatform, useT } from '@drizztdourden08/brock-react';
import { decodePng } from './decode-png';
import { encodePng } from './encode-png';
import { importPicture } from './import-picture';
import { paintPicture } from './paint-picture';
import { paletteOfCell } from './palette-of-cell';
import { PNG } from './png-transfer.constants';
import type { PngTransferParams } from './png-transfer.type';

const usePngTransfer = ({ target, layout, art, fileName, commit }: PngTransferParams) => {
  const t = useT();
  const [notice, setNotice] = useState('');

  const importPng = useCallback(async () => {
    const picked = await getPlatform().filePicker.pickFile({ extensions: [PNG] });
    const image = picked ? await decodePng(picked.bytes) : null;
    if (!picked) return;
    if (image?.width !== layout.width || image.height !== layout.height) {
      setNotice(t('views-sprite-studio:png.wrongSize', { width: layout.width, height: layout.height }));
      return;
    }
    commit(importPicture({ target, layout, art, image }));
    setNotice(t('views-sprite-studio:png.imported'));
  }, [art, commit, layout, t, target]);

  const savePng = useCallback(async () => {
    const bytes = await encodePng(paintPicture(layout, art, paletteOfCell(target)));
    if (!bytes) return;
    const result = await getPlatform().filePicker.saveFile({ name: `${fileName}.${PNG}`, bytes, extensions: [PNG] });
    setNotice(result.saved ? t('views-sprite-studio:png.saved', { name: result.name ?? fileName }) : result.error ?? '');
  }, [art, fileName, layout, t, target]);

  return { importPng, savePng, notice };
};

export { usePngTransfer };
