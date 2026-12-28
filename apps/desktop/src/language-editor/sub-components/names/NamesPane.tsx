/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { NamesList, AddNameForm } from '@rotp/design/packs';
import { useT } from '@drizztdourden08/brock-react';
import { useNamesWords } from '../../behavior/names';
import { ChangeNotice } from './ChangeNotice';
import { LinkNotice } from './LinkNotice';
import { NameEditorPane } from './NameEditorPane';
import { NamesToolbar } from './NamesToolbar';
import { PackSelect } from './PackSelect';
import { useAddNameForm } from './useAddNameForm';
import { useNoteRows } from './useNoteRows';
import type { NamesPaneProps } from './names-pane.type';
import './NamesPane.css';

const NamesPane = (props: NamesPaneProps) => {
  const { view, readOnly, terms, metrics, sheet } = props;
  const { list, uses, found, conversion, snapshot, pack } = view;
  const t = useT();
  const words = useNamesWords();
  const creation = useAddNameForm(view);
  const rows = useNoteRows(view);
  const editing = list.selectedKey !== null;
  const unlinked = pack.packed.size === 0 && uses.lines.size === 0 && found !== null && found.size > 0;

  return (
    <Box className="names-pane">
      <NamesToolbar list={list} readOnly={readOnly} onNew={creation.show} onConvert={conversion.start} />
      <PackSelect pack={pack} />
      <ChangeNotice snapshot={snapshot} outcome={conversion.outcome} />
      {unlinked ? (
        <LinkNotice readOnly={readOnly} onConvert={conversion.start}>{t('language-names:none-linked')}</LinkNotice>
      ) : null}
      {creation.open ? (
        <AddNameForm
          words={words.creation}
          keyFor={list.keyFor}
          keyProblem={creation.keyProblem}
          textProblem={creation.textProblem}
          onAdd={creation.add}
          onCancel={creation.hide}
        />
      ) : null}
      <Box className={editing ? 'names-pane__body names-pane__body--split' : 'names-pane__body'}>
        <NamesList rows={rows} words={words.list} selectedKey={list.selectedKey} compact={editing} onSelect={list.select} />
        {editing ? (
          <NameEditorPane
            view={view}
            terms={terms}
            metrics={metrics}
            sheet={sheet}
            readOnly={readOnly}
            showUnlinked={!unlinked}
          />
        ) : null}
      </Box>
    </Box>
  );
};

export { NamesPane };
