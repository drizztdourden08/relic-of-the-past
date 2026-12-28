/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Button, Icon, Text } from '@drizztdourden08/tessera/primitives';
import { mergedArt } from '../behavior/merged-art';
import { replacementOf } from '../behavior/replacement-of';
import { sheetLayout } from '../behavior/sheet-layout';
import type { StudioArt } from '../behavior/studio-art.type';
import { usePngTransfer } from '../behavior/usePngTransfer';
import type { ListImportProps } from './ListImport.type';

const ListImport = ({ target, game, replacement, onSave }: ListImportProps) => {
  const t = useT();
  const layout = useMemo(() => sheetLayout(target), [target]);
  const art = useMemo(() => mergedArt(game, replacement), [game, replacement]);
  const png = usePngTransfer({ target, layout, art, fileName: target.name, commit: (next: StudioArt) => onSave(replacementOf(target.id, next, game)) });

  return (
    <>
      {png.notice && <Text variant="caption" tone="muted">{png.notice}</Text>}
      <Button variant="secondary" size="sm" icon={<Icon name="upload" />} title={t('views-sprite-studio:png.sheetHint', { name: target.name })} onClick={() => void png.importPng()}>
        {t('views-sprite-studio:action.importPng')}
      </Button>
    </>
  );
};

export { ListImport };
