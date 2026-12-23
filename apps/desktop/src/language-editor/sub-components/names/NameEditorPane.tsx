/* @layer renderer-components @kind component */
import { useCallback, useMemo } from 'react';
import { Box, Button, Flex, Text } from '@drizztdourden08/tessera/primitives';
import { NameFitPreview, NameFormsCard, NameValuesGrid } from '@rotp/design/packs';
import type { NameFieldHint } from '@rotp/design/packs';
import { useT } from '@drizztdourden08/brock-react';
import { FIT_TONES, fitStatusText, useNamesWords } from '../../behavior/names';
import type { NameEditorPaneProps } from './names-pane.type';

const NameEditorPane = (props: NameEditorPaneProps) => {
  const { name, preview, uses, terms, metrics, sheet, readOnly, onBack } = props;
  const t = useT();
  const words = useNamesWords();
  const { declaration, strangers, menuFit, inline } = name;
  const handleInline = useCallback(() => { void inline(); }, [inline]);

  const baseHint = useMemo<NameFieldHint | null>(() => (strangers.length === 0 ? null : {
    tone: 'danger',
    text: fitStatusText(t, 'bad-glyph', strangers.join(' ')),
  }), [strangers, t]);
  const menuHint = useMemo<NameFieldHint | null>(() => (menuFit === null ? null : {
    tone: FIT_TONES[menuFit.status],
    text: fitStatusText(t, menuFit.status, menuFit.detail ?? null),
  }), [menuFit, t]);
  const line = useMemo(() => (preview.line === null ? null : {
    blocks: preview.line.blocks,
    title: t('language-editor:names.line', { id: preview.line.entryId }),
    tone: FIT_TONES[preview.line.status],
    status: fitStatusText(t, preview.line.status, preview.line.detail),
  }), [preview.line, t]);

  if (!declaration) return null;
  const used = (uses.counts[declaration.key] ?? 0) > 0;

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
      {readOnly ? null : (
        <Flex gap="sm" wrap>
          {name.removable ? (
            <Button variant="danger" size="sm" disabled={used} onClick={name.reset}>
              {t('language-editor:names.remove')}
            </Button>
          ) : (
            <Button variant="secondary" size="sm" disabled={!name.canReset} onClick={name.reset}>
              {t('language-editor:names.reset')}
            </Button>
          )}
          <Button variant="tertiary" size="sm" disabled={!used} onClick={handleInline}>
            {t('language-editor:names.inline')}
          </Button>
        </Flex>
      )}
    </Box>
  );
};

export { NameEditorPane };
