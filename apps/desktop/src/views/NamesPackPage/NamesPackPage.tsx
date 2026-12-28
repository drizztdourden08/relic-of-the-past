/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Center, EmptyState, Spinner } from '@drizztdourden08/tessera/primitives';
import { usePackDraft } from './behavior/usePackDraft';
import type { NamesPackPageProps } from './NamesPackPage.type';
import { PackSheet } from './sub-components/PackSheet';
import './NamesPackPage.css';

const NamesPackPage = (props: NamesPackPageProps) => {
  const { packId, revision, onSaved, ...rest } = props;
  const t = useT();
  const draft = usePackDraft({ packId, revision, onSaved });

  if (draft.loading) return <Center><Spinner /></Center>;
  if (draft.pack === null) return <EmptyState message={t('language-names:page.unreadable')} />;

  return <PackSheet {...rest} packId={packId} pack={draft.pack} draft={draft} />;
};

export { NamesPackPage };
