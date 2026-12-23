/* @layer renderer-components @kind component */
import { EmptyState } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { TextGroupsTab } from './text-groups';
import type { TextPaneProps } from './TextPane.type';

const TextPane = (props: TextPaneProps) => {
  const { text, readOnly } = props;
  const t = useT();

  if (text.groups.length === 0) return <EmptyState message={t('language-editor:text.none')} />;

  return (
    <TextGroupsTab
      groups={text.groups}
      activeGroup={text.activeGroup}
      values={text.values}
      readOnly={readOnly}
      onSelectGroup={text.selectGroup}
      onChangeValue={text.setValue}
    />
  );
};

export { TextPane };
