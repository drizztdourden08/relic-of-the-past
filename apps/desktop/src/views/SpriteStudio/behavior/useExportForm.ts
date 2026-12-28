/* @layer renderer-hooks @kind logic */
import { useCallback, useMemo, useState } from 'react';
import type { StudioEntry, StudioExportRequest, StudioPack } from '../SpriteStudio.type';
import { colorsInRange } from './colors-in-range';
import { exportRows } from './export-rows';
import { usePreviewList } from './usePreviewList';

type ExportFields = Pick<StudioExportRequest, 'name' | 'author' | 'version' | 'license' | 'description'>;

const fieldsOf = ({ name, author, version, license, description }: StudioPack): ExportFields => ({ name, author, version, license, description });

const useExportForm = (pack: StudioPack, entries: readonly StudioEntry[]) => {
  const [fields, setFields] = useState<ExportFields>(() => fieldsOf(pack));
  const [ownWork, setOwnWork] = useState(false);
  const previewList = usePreviewList();
  const rows = useMemo(() => exportRows(pack, entries), [entries, pack]);
  const untouched = rows.reduce((sum, row) => sum + row.total - row.changed, 0);
  const inRange = useMemo(() => colorsInRange(pack, entries), [entries, pack]);
  const filled = fields.name.trim() !== '' && fields.author.trim() !== '' && fields.license.trim() !== '';

  const setField = useCallback((field: keyof ExportFields, value: string) => {
    setFields((known) => ({ ...known, [field]: value }));
  }, []);

  const request = useMemo((): StudioExportRequest => ({ packId: pack.id, ...fields, previews: previewList.previews, ownWork }), [
    fields, ownWork, pack.id, previewList.previews,
  ]);

  return {
    fields, setField, ownWork, setOwnWork, previewList, rows, untouched, inRange, filled, request,
    canExport: inRange && filled,
    canShare: inRange && filled && ownWork,
  };
};

export { useExportForm };
