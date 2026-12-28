/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Checkbox, Stack } from '@drizztdourden08/tessera/primitives';
import type { PackageRow } from '../behavior/package-rows.type';
import { PackageRowLabel } from './PackageRowLabel';
import type { PackageRowsProps } from './PackageRows.type';

const PackageRows = ({ rows, checked, onToggle }: PackageRowsProps) => {
  const t = useT();

  const valueOf = ({ building, tiles }: PackageRow): string => {
    if (building) return t('views-sprite-studio:package.roomChange');
    return tiles > 0 ? t('views-sprite-studio:tiles.count', { count: tiles }) : t('views-sprite-studio:saved.colors');
  };

  return (
    <Stack gap="xs">
      {rows.map((row) => (
        <Checkbox
          key={row.key}
          boxed
          className="sprite-studio__package-row"
          checked={row.allowed && checked.has(row.key)}
          disabled={!row.allowed}
          label={(
            <PackageRowLabel
              name={row.name}
              note={t(row.allowed ? 'views-sprite-studio:package.from' : 'views-sprite-studio:package.refused', { pack: row.packName })}
              value={valueOf(row)}
            />
          )}
          onChange={(on) => onToggle(row.key, on)}
        />
      ))}
    </Stack>
  );
};

export { PackageRows };
