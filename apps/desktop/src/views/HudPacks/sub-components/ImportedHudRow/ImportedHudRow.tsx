/* @layer renderer-components @kind component */
import type { MouseEvent } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { Button, Icon, IconButton, Inline, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { ListItemRow } from '@drizztdourden08/tessera/composites';
import { HookshopChip } from '@app/compounds/HookshopChip';
import { creditText } from '@app/hud/hud-copy/credit-text';
import type { ImportedHudRowProps } from './ImportedHudRow.type';

const ImportedHudRow = (props: ImportedHudRowProps) => {
  const { hud, about, open, busy, fromHookshop, copyRefusal, onOpen, onCopy, onDelete } = props;
  const t = useT();
  const text = useText();
  const { name, version, basedOn } = hud.summary;
  const deleteLabel = t('hud-editor:shelf.delete', { name });

  const only = (act: () => void) => (event: MouseEvent) => {
    event.stopPropagation();
    act();
  };

  return (
    <Stack gap="xs">
      <ListItemRow
        icon={<Icon name="package" />}
        name={version === '' ? name : t('hud-editor:packs.name-version', { name, version })}
        meta={about}
        columns={fromHookshop ? [{ primary: <HookshopChip />, align: 'end' }] : undefined}
        selected={open}
        onClick={busy ? undefined : onOpen}
        actionVisibility="always"
        action={(
          <Inline gap="xs" align="center">
            <Button variant="ghost" size="xs" disabled={busy || copyRefusal !== null} onClick={only(onCopy)}>{t('hud-editor:packs.copy')}</Button>
            <IconButton variant="ghost" size="xs" tone="danger" disabled={busy} label={deleteLabel} tooltip={deleteLabel} onClick={only(onDelete)}>
              <Icon name="x" />
            </IconButton>
          </Inline>
        )}
      />
      {basedOn && <Text variant="caption" tone="muted">{text(creditText(basedOn))}</Text>}
      {copyRefusal !== null && <Text variant="caption" tone="muted">{text(copyRefusal)}</Text>}
    </Stack>
  );
};

export { ImportedHudRow };
