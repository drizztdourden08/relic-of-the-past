/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { mergeTransition } from '@app/hud-layout-editing/transition-edits';
import { EnterExitField } from './EnterExitField';
import type { HudEnterExitTransition } from '@rotp/hud';
import type { EnterExitEditorProps } from './EnterExitEditor.type';

const EnterExitEditor = (props: EnterExitEditorProps) => {
  const t = useT();
  const { node, onPatch, scope, insideRepeat } = props;
  const { transition } = node;
  const set = (which: 'enter' | 'exit', value: HudEnterExitTransition | undefined): void =>
    onPatch({ transition: mergeTransition(transition, { [which]: value }) });

  return (
    <Box className="hud-inspect__group">
      {(['enter', 'exit'] as const).map((which) => (
        <EnterExitField
          key={which}
          label={t(`hud-editor:enter-exit.${which}`)}
          value={transition?.[which]}
          onChange={(value) => set(which, value)}
          scope={scope}
          insideRepeat={insideRepeat}
        />
      ))}
      {insideRepeat !== true && (
        <Text className="hud-editor__hint">
          {t('hud-editor:enter-exit-editor.text.this-node-is-not-inside')}
        </Text>
      )}
    </Box>
  );
};

export { EnterExitEditor };
