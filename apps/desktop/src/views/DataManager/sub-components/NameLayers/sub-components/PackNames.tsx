/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Card } from '@drizztdourden08/tessera/primitives';
import { NamesPackViewer } from '@rotp/design/packs';
import type { NamesPackViewerWords } from '@rotp/design/packs';
import { usePackContents } from '../behavior/usePackContents';
import type { PackNamesProps } from './PackNames.type';

const PackNames = (props: PackNamesProps) => {
  const t = useT();
  const pack = usePackContents(props);
  const words = useMemo<NamesPackViewerWords>(() => ({
    list: t('data-manager:pack-names.title'),
    language: t('data-manager:pack-names.language'),
    empty: t('data-manager:pack-names.empty'),
    same: t('data-manager:pack-names.same'),
    added: (label) => t('data-manager:pack-names.added', { label }),
    changed: (original) => t('data-manager:pack-names.changed', { original }),
    menuOnly: (original) => t('data-manager:pack-names.menu-only', { original }),
  }), [t]);

  if (!pack) return null;
  return (
    <Card title={words.list} level={4}>
      <NamesPackViewer pack={pack} words={words} />
    </Card>
  );
};

export { PackNames };
