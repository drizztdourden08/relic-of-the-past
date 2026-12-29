/* @layer renderer-components @kind component */
import { useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { PhoneColumns, StudioPanelContent } from '@app/studio';
import type { PhoneColumn } from '@app/studio';
import { useEditorTools } from '../behavior/useEditorTools';
import { useEditSession } from '../behavior/useEditSession';
import type { EditColumn } from '../SpriteStudio.type';
import { ColorSection } from './ColorSection';
import { EditorNotices } from './EditorNotices';
import type { EditScreenProps } from './EditScreen.type';
import { PictureStage } from './PictureStage';
import { PoseList } from './PoseList';
import { TileSection } from './TileSection';

const PhoneEditScreen = (props: EditScreenProps) => {
  const { model, pack, target } = props;
  const t = useT();
  const [column, setColumn] = useState<EditColumn>('draw');
  const { editor, groups } = useEditSession(props);
  const tools = useEditorTools(editor);

  const columns: PhoneColumn<EditColumn>[] = [
    {
      id: 'draw',
      title: t('views-sprite-studio:editor.draw'),
      tools: [...groups.filter(({ id }) => id !== 'file'), ...tools],
      content: <PictureStage editor={editor} />,
    },
    {
      id: 'pictures',
      title: t('views-sprite-studio:poses.title'),
      tools: groups.filter(({ id }) => id === 'file'),
      content: <StudioPanelContent><PoseList editor={editor} /></StudioPanelContent>,
    },
    {
      id: 'colors',
      title: t('views-sprite-studio:colors.title'),
      content: (
        <StudioPanelContent>
          <ColorSection editor={editor} />
          <TileSection editor={editor} />
        </StudioPanelContent>
      ),
    },
  ];

  return (
    <PhoneColumns
      label={t('views-sprite-studio:editor.label', { name: target.name })}
      columns={columns}
      column={column}
      onColumn={setColumn}
      banner={<EditorNotices editor={editor} packId={pack.id} bxel={model.host.bxel} />}
    />
  );
};

export { PhoneEditScreen };
