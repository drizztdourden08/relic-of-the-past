/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { DialogShell } from '@drizztdourden08/tessera/composites';
import { Box, Button, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { LICENSES, SPRITE_PACK_EXTENSION } from '@rotp/hub-contracts';
import { itemAt } from '@app/checked-access';
import { StudioSection } from '@app/studio';
import { usePackageForm } from '../behavior/usePackageForm';
import { PackageClashes } from './PackageClashes';
import type { PackageDialogProps } from './PackageDialog.type';
import { PackageRows } from './PackageRows';
import { PackTextFields } from './PackTextFields';
import { PreviewField } from './PreviewField';

const FIELDS = ['name', 'author', 'license'] as const;

const PackageDialog = ({ entries, host, onClose }: PackageDialogProps) => {
  const t = useT();
  const mine = host.packs.find((pack) => pack.origin === 'mine');
  const form = usePackageForm(host.packs, entries, {
    name: t('views-sprite-studio:package.newName'),
    author: mine?.author ?? '',
    license: mine?.license ?? itemAt(LICENSES, 0).id,
  });
  const { rows, plan } = form;
  const packNameOf = (packId: string): string => host.packs.find((pack) => pack.id === packId)?.name ?? packId;
  const nameOf = (target: string): string => rows.find((row) => row.target === target)?.name ?? target;
  const packCount = new Set(plan.picks.map((pick) => pick.packId)).size;
  const make = () => {
    void host.makePackage(form.request).then((done) => { if (done) onClose(); });
  };

  return (
    <DialogShell
      open
      size="lg"
      steady
      onClose={onClose}
      title={t('views-sprite-studio:package.title')}
      headerExtra={<Text variant="caption" tone="muted" mono>{SPRITE_PACK_EXTENSION}</Text>}
      actions={(
        <>
          <Text variant="caption" tone="muted" className="sprite-studio__footer-note">
            {t('views-sprite-studio:package.count', { count: plan.picks.length, packs: packCount })}
          </Text>
          <Button variant="ghost" onClick={onClose}>{t('views-sprite-studio:action.cancel')}</Button>
          <Button variant="primary" disabled={!form.canMake} onClick={make}>
            {t('views-sprite-studio:package.make')}
          </Button>
        </>
      )}
    >
      <Box className="sprite-studio__dialog">
        <Stack gap="md">
          <PackTextFields fields={FIELDS} values={form.fields} onChange={form.setField} />
          <PreviewField previews={form.previewList.previews} full={form.previewList.full} onAdd={() => void form.previewList.add()} onRemove={form.previewList.remove} />
        </Stack>
        <Stack gap="md">
          <StudioSection title={t('views-sprite-studio:package.contents')}>
            <PackageRows rows={rows} checked={form.checked} onToggle={form.toggle} />
          </StudioSection>
          <PackageClashes clashes={plan.clashes} nameOf={nameOf} packNameOf={packNameOf} onKeep={form.keepOnly} />
        </Stack>
      </Box>
    </DialogShell>
  );
};

export { PackageDialog };
