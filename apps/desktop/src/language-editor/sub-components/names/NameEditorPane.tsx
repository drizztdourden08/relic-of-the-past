/* @layer renderer-components @kind component */
import { Box, Callout } from '@drizztdourden08/tessera/primitives';
import { NameFitPreview, NameFormsCard, NameValuesGrid } from '@rotp/design/packs';
import { useT } from '@drizztdourden08/brock-react';
import { FIT_TONES, fitStatusText, namePresence, useNamesWords } from '../../behavior/names';
import { LinkNotice } from './LinkNotice';
import { NameEditorActions } from './NameEditorActions';
import { NameEditorHead } from './NameEditorHead';
import { presenceText } from './presence-text';
import { useNameHints } from './useNameHints';
import type { NameEditorPaneProps } from './names-pane.type';

const NameEditorPane = (props: NameEditorPaneProps) => {
  const { view, terms, metrics, sheet, readOnly, showUnlinked } = props;
  const { name, preview, uses, found, conversion, pack, list } = view;
  const t = useT();
  const words = useNamesWords();
  const { declaration, menuFit } = name;
  const lines = declaration ? (uses.counts[declaration.key] ?? 0) : 0;
  const presence = namePresence(name.entry, lines, found);
  const { baseHint, menuHint, forms, line } = useNameHints(name, preview, presence);

  if (!declaration) return null;
  const packed = pack.packed.get(declaration.key);

  return (
    <Box className="name-editor">
      <NameEditorHead label={declaration.label} nameKey={declaration.key} onClose={list.back} />
      {presence === 'unlinked' && showUnlinked ? (
        <LinkNotice readOnly={readOnly} onConvert={conversion.start}>{presenceText(t, presence)}</LinkNotice>
      ) : null}
      {packed ? <Callout tone="info">{t('language-names:pack.wins', packed)}</Callout> : null}
      <NameValuesGrid
        base={name.base}
        grammar={name.grammar}
        facts={name.facts}
        menu={name.menu}
        baseHint={baseHint}
        menuHint={menuHint}
        readOnly={readOnly}
        words={words.values}
        onBaseChange={name.setBase}
        onGrammarChange={name.setGrammar}
        onMenuChange={name.setMenu}
      />
      <NameFormsCard forms={forms} readOnly={readOnly} words={words.forms} onOverride={name.setForm} />
      <NameFitPreview
        line={line}
        position={t('language-editor:names.preview.position', { at: preview.position + 1, total: preview.total })}
        terms={terms}
        metrics={metrics}
        sheet={sheet}
        menuLines={menuFit === null ? null : menuFit.lines}
        menuStatus={menuFit === null ? null : fitStatusText(t, menuFit.status, menuFit.detail ?? null)}
        menuTone={menuFit === null ? 'neutral' : FIT_TONES[menuFit.status]}
        words={words.preview}
        onPrevious={preview.previous}
        onNext={preview.next}
      />
      {readOnly ? null : <NameEditorActions name={name} label={declaration.label} used={lines > 0} />}
    </Box>
  );
};

export { NameEditorPane };
