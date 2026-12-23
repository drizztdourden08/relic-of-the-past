/* @layer renderer-components @kind component */
import { useCallback, useMemo } from 'react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { HexGrid, HexLegend } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { lockedAt } from '../behavior/locked-at';
import { tintAt } from '../behavior/tint-at';
import { FIELD_GROUPS, GROUP_KEY, GROUP_TINT } from '../RawTab.constants';
import type { RawHexProps } from '../RawTab.type';

/** The bytes of the draft as a hex grid tinted by field group, with what each tint stands for under it. */
const RawHex = ({ block, base, readOnly, kept, marked, selected, onSelect, onEdit }: RawHexProps) => {
  const t = useT();
  const legend = useMemo(() => FIELD_GROUPS.map((group) => ({ tint: GROUP_TINT[group], label: t(GROUP_KEY[group]) })), [t]);
  const dimmed = useCallback((offset: number) => kept !== null && !kept.has(offset), [kept]);

  return (
    <Box className="save-studio__raw-hex">
      <Box className="save-studio__raw-grid">
        <HexGrid
          label={t('save-studio-raw:grid.label')}
          bytes={block}
          base={base}
          tintOf={tintAt}
          dimmed={dimmed}
          locked={lockedAt}
          marked={marked}
          selected={selected}
          readOnly={readOnly}
          onSelect={onSelect}
          onEdit={onEdit}
        />
      </Box>
      <HexLegend label={t('save-studio-raw:legend.label')} entries={legend} changedLabel={t('save-studio-raw:legend.changed')} />
      <Text variant="caption" tone="muted">{t('save-studio-raw:legend.unnamed')}</Text>
    </Box>
  );
};

export { RawHex };
