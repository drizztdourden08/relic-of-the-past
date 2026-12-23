/* @layer renderer-components @kind component */
import { useCallback, useMemo, useState } from 'react';
import { Center, EmptyState, Spinner } from '@drizztdourden08/tessera/primitives';
import { StudioLayout } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { StudioPane, StudioPanelContent } from '@app/studio';
import { useLanguageEditor } from './behavior/useLanguageEditor';
import { useDialogueView } from './behavior/useDialogueView';
import { useEditorTabs } from './behavior/useEditorTabs';
import { useNamesView } from './behavior/useNamesView';
import { useSetExport } from './behavior/useSetExport';
import { useTextGroups } from './behavior/useTextGroups';
import { useStudioActions } from './behavior/studio-frame/useStudioActions';
import { EditorPanes } from './sub-components/EditorPanes';
import { StaleGameNotice } from './sub-components/StaleGameNotice';
import { LanguageProperties } from './sub-components/studio-frame/LanguageProperties';
import { sectionToolGroups } from './sub-components/studio-frame/section-tool-groups';
import { StudioStatus } from './sub-components/studio-frame/StudioStatus';
import { LANGUAGE_EDITOR_MIN_WIDTH, PROPERTIES_PANEL } from './sub-components/studio-frame/studio-frame.constants';
import { ConversionReview } from './sub-components/names';
import type { LanguageEditorProps } from './LanguageEditor.type';
import './LanguageEditor.css';

const LanguageEditor = (props: LanguageEditorProps) => {
  const { id, readOnly = false, origin = null } = props;
  const t = useT();
  const editor = useLanguageEditor(id, readOnly);
  const { set, loading, error, dirty, saving, saveError, unsavedLines, unkept, issues, saveNow } = editor;

  const [tab, setTab] = useState('dialogue');
  const { dialogue, selection, find, tabProps } = useDialogueView(editor, readOnly);
  const names = useNamesView({ editor, dialogue, metrics: tabProps.metrics });
  const blocked = names.nameIssues.length > 0;
  const { exporting, exportStatus, exportSet } = useSetExport({ id, dirty, saveNow });
  const text = useTextGroups(set, editor.setTextValue);
  const tabs = useEditorTabs({ dialogueCount: dialogue.length, nameCount: editor.names.index.size, issueCount: names.report.total, groups: text.groups });
  const warnings = useMemo(() => Object.values(issues).filter((entry) => entry.length > 0).length, [issues]);
  const actions = useStudioActions({ readOnly, dirty, saving, exporting, blocked, onSave: saveNow, onExport: exportSet });

  const { onOpen } = tabProps;
  const openEntry = useCallback((entryId: number) => { setTab('dialogue'); onOpen(entryId); }, [onOpen]);

  if (loading) return <Center><Spinner /></Center>;
  if (error || !set) return <EmptyState message={error ?? t('language-editor:studio.unreadable')} />;

  const properties = (
    <LanguageProperties
      set={set}
      warnings={warnings}
      selection={tab === 'dialogue' ? selection : null}
      readOnly={readOnly}
      onNote={editor.setEntryNote}
    />
  );

  return (
    <StudioPane
      label={t('language-editor:studio.label')}
      actions={actions}
      status={<StudioStatus check={names.check} nameIssues={names.nameIssues} exportStatus={exportStatus} saveError={saveError} readOnly={readOnly} saving={saving} dirty={dirty || names.waiting} unsavedLines={unsavedLines} unkept={unkept} />}
      banner={<><StaleGameNotice />{origin}</>}
      className="language-studio"
    >
      <StudioLayout
        editorLabel={t('language-editor:studio.editor-label')}
        compactToolbar
        editorMinWidth={LANGUAGE_EDITOR_MIN_WIDTH}
        toolbar={sectionToolGroups(t, {
          tabs,
          tab,
          query: find.query,
          filter: find.filter,
          onTabChange: setTab,
          onQueryChange: find.setQuery,
          onFilterChange: find.setFilter,
        })}
        end={{ ...PROPERTIES_PANEL, title: t('language-editor:studio.properties'), content: <StudioPanelContent>{properties}</StudioPanelContent> }}
      >
        <EditorPanes tab={tab} readOnly={readOnly} editor={editor} dialogue={tabProps} names={names} text={text} onOpenEntry={openEntry} />
      </StudioLayout>

      <ConversionReview conversion={names.conversion} />
    </StudioPane>
  );
};

export { LanguageEditor };
