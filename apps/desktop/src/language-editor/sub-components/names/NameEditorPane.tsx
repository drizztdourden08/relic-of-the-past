/* @layer renderer-components @kind component */
import { Box, Button, Flex, Text } from '@drizztdourden08/tessera/primitives';
import { NameFitPreview, NameFormsCard, NameValuesGrid } from '@rotp/design/packs';
import { useT } from '@drizztdourden08/brock-react';
import { FIT_TONES, fitStatusText, namePresence, useNamesWords } from '../../behavior/names';
import { NameEditorActions } from './NameEditorActions';
import { useNameHints } from './useNameHints';
import type { NameEditorPaneProps } from './names-pane.type';

const NameEditorPane = (props: NameEditorPaneProps) => {
  const { name, preview, uses, found, terms, metrics, sheet, readOnly, onBack } = props;
  const t = useT();
  const words = useNamesWords();
  const { declaration, menuFit } = name;
  const lines = declaration ? (uses.counts[declaration.key] ?? 0) : 0;
  const { baseHint, menuHint, line } = useNameHints(name, preview, namePresence(name.entry, lines, found));

  if (!declaration) return null;

  return (
    <Box className="name-editor">
      <Flex gap="sm" align="center" wrap>
        <Button variant="quiet" size="sm" onClick={onBack}>{t('language-editor:names.back')}</Button>
        <Text as="span" variant="subtitle">{declaration.label}</Text>
        <Text as="span" mono variant="caption" className="name-editor__key">{declaration.key}</Text>
      </Flex>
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
      {name.forms.length === 0 ? null : (
        <NameFormsCard forms={name.forms} readOnly={readOnly} words={words.forms} onOverride={name.setForm} />
      )}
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
      {readOnly ? null : <NameEditorActions name={name} used={lines > 0} />}
    </Box>
  );
};

export { NameEditorPane };
