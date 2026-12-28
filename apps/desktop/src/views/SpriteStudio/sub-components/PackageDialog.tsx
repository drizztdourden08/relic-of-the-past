/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { DialogShell } from '@drizztdourden08/tessera/composites';
import { Button, Checkbox, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { SPRITE_PACK_EXTENSION } from '@rotp/hub-contracts';
import { StudioSection } from '@app/studio';
import { usePackageForm } from '../behavior/usePackageForm';
import { PackageClashes } from './PackageClashes';
import type { PackageDialogProps } from './PackageDialog.type';
import { PackageRowLabel } from './PackageRowLabel';
import { PackTextFields } from './PackTextFields';
import { PreviewField } from './PreviewField';

const FIELDS = ['name', 'author', 'license'] as const;

const PackageDialog = ({ entries, host, onClose }: PackageDialogProps) => {
  const t = useT();
  const mine = host.packs.find((pack) => pack.origin === 'mine');
  const form = usePackageForm(host.packs, entries, {
    name: t('views-sprite-studio:package.newName'),
    author: mine?.author ?? '',
    license: mine?.license ?? '',
  });
  const { rows, plan } = form;
  const packNameOf = (packId: string): string => host.packs.find((pack) => pack.id === packId)?.name ?? packId;
  const nameOf = (target: string): string => rows.find((row) => row.target === target)?.name ?? target;
  const packCount = new Set(plan.picks.map((pick) => pick.packId)).size;

  return (
    <DialogShell
      open
      size="lg"
      onClose={onClose}
      title={t('views-sprite-studio:package.title')}
      headerExtra={<Text variant="caption" tone="muted" mono>{SPRITE_PACK_EXTENSION}</Text>}
      actions={(
        <>
          <Text variant="caption" tone="muted">{t('views-sprite-studio:package.count', { count: plan.picks.length, packs: packCount })}</Text>
          <Button variant="ghost" onClick={onClose}>{t('views-sprite-studio:action.cancel')}</Button>
          <Button variant="primary" disabled={!form.canMake} onClick={() => void host.makePackage(form.request).then(onClose)}>
            {t('views-sprite-studio:package.make')}
          </Button>
        </>
      )}
    >
      <Stack gap="lg" className="sprite-studio__dialog">
        <PackTextFields fields={FIELDS} values={form.fields} onChange={form.setField} />
        <PreviewField previews={form.previewList.previews} full={form.previewList.full} onAdd={() => void form.previewList.add()} onRemove={form.previewList.remove} />
        <StudioSection title={t('views-sprite-studio:package.contents')}>
          <Stack gap="xs">
            {rows.map((row) => (
              <Checkbox
                key={row.key}
                boxed
                checked={row.allowed && form.checked.has(row.key)}
                disabled={!row.allowed}
                label={<PackageRowLabel name={row.name} note={t(row.allowed ? 'views-sprite-studio:package.from' : 'views-sprite-studio:package.refused', { pack: row.packName })} />}
                onChange={(on) => form.toggle(row.key, on)}
              />
            ))}
          </Stack>
        </StudioSection>
        <PackageClashes clashes={plan.clashes} nameOf={nameOf} packNameOf={packNameOf} onKeep={form.keepOnly} />
      </Stack>
    </DialogShell>
  );
};

export { PackageDialog };
