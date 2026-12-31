/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box, Icon, IconButton, Text } from '@drizztdourden08/tessera/primitives';
import type { ModListProps } from '../ModsPage.type';
import { useModOrder } from '../behavior/useModOrder';
import { FoundModRow } from './FoundModRow';
import './ModList.css';

const ModList = (props: ModListProps) => {
  const { rows, disabled, onSwapNext, onTake } = props;
  const t = useT();
  const running = useMemo(() => rows.filter(({ place }) => place !== null), [rows]);
  const { listRef, drag, message, onGripKey } = useModOrder(running);
  const isOrdered = running.length > 1;
  const common = { count: running.length, disabled, onSwapNext, onTake };

  return (
    <Box>
      {isOrdered && <Text as="p" variant="caption">{t('mods:order')}</Text>}
      <Box ref={listRef} role="list">
        {running.map((row, index) => (
          <Box key={row.mod.id} role="listitem" className="mod-list__item" data-reorder-index={index} data-reorder-key={row.mod.id} data-drop={drag.dropMark(index, running.length)}>
            <FoundModRow
              {...row}
              {...common}
              handle={isOrdered && (
                <IconButton size="sm" variant="ghost" className="mod-list__grip" label={t('mods:move', { name: row.mod.manifest.name })} {...drag.handlers(index)} onKeyDown={(event) => onGripKey(event, index)}>
                  <Icon name="grip-vertical" />
                </IconButton>
              )}
            />
          </Box>
        ))}
      </Box>
      <Box role="list">
        {rows.filter(({ place }) => place === null).map((row) => <Box key={row.mod.id} role="listitem"><FoundModRow {...row} {...common} handle={isOrdered && <Box className="mod-list__gap" />} /></Box>)}
      </Box>
      <Text as="p" className="mod-list__said" aria-live="polite">{message}</Text>
    </Box>
  );
};

export { ModList };
