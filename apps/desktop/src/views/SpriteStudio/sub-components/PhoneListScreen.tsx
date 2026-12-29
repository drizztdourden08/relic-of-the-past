/* @layer renderer-components @kind component */
import { useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { PhoneColumns, StudioPanelContent } from '@app/studio';
import type { PhoneColumn } from '@app/studio';
import type { StudioModel, StudioScreenProps } from '../behavior/studio-model.type';
import { useListTools } from '../behavior/useListTools';
import type { ListColumn } from '../SpriteStudio.type';
import { EntryDetail } from './EntryDetail';
import { PackFileButtons } from './PackFileButtons';
import { PackPanel } from './PackPanel';
import { TargetGrid } from './TargetGrid';

const PhoneListScreen = ({ model }: StudioScreenProps) => {
  const t = useT();
  const { view, filter } = model;
  const [column, setColumn] = useState<ListColumn>('sprites');
  const filters = useListTools(filter);
  const picking = useMemo((): StudioModel => ({
    ...model,
    view: { ...view, selectEntry: (id) => { view.selectEntry(id); setColumn('selected'); } },
  }), [model, view]);
  const title = t('views-sprite-studio:title');

  const columns: PhoneColumn<ListColumn>[] = [
    {
      id: 'packs',
      title: t('views-sprite-studio:packs.title'),
      tools: [{ id: 'pack', label: t('views-sprite-studio:bar.pack'), content: <PackFileButtons model={model} /> }],
      content: <PackPanel model={model} />,
    },
    { id: 'sprites', title, tools: filters, content: <TargetGrid model={picking} /> },
    {
      id: 'selected',
      title: t('views-sprite-studio:detail.title'),
      content: <StudioPanelContent><EntryDetail model={model} /></StudioPanelContent>,
    },
  ];

  return <PhoneColumns label={title} columns={columns} column={column} onColumn={setColumn} />;
};

export { PhoneListScreen };
