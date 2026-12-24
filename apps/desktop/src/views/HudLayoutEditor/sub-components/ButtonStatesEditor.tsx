/* @layer renderer-components @kind component */
import { Box, Field, Flex, SegmentedControl, Select } from '@drizztdourden08/tessera/primitives';
import { useSlotScheme } from '@app/hud-layout-editing/slot-scheme';
import { BUTTON_STATE_NAMES, VERB_NAMES, namedOptions } from '@app/hud-layout-editing/value-names';
import { ButtonStateRow } from './ButtonStateRow';
import { SlotRefField } from './SlotRefField';
import { STATES, VERBS } from './ButtonStatesEditor.constants';
import type { HudButtonVerb } from '@rotp/hud';
import type { ButtonStatesEditorProps } from './ButtonStatesEditor.type';
import { useT } from '@drizztdourden08/brock-react';

const ButtonStatesEditor = (props: ButtonStatesEditorProps) => {
  const t = useT();
  const { spec, onChange, glyphPacks } = props;
  const { bind, states } = spec;
  const slots = useSlotScheme();
  const bindOptions = [
    { value: 'verb', label: t('hud-editor:button-states.bind.verb') },
    { value: 'slot', label: t('hud-editor:button-states.bind.slot') },
  ];

  const setBindKind = (kind: string): void => {
    onChange({ bind: kind === 'verb' ? { kind: 'verb', verb: 'pause' } : { kind: 'slot', index: 1 } });
  };

  return (
    <Box className="hud-inspect__group">
      <Field size="sm" label={t('hud-editor:button-states-editor.label.binds-to')}>
        <SegmentedControl size="sm" value={bind.kind} options={bindOptions} onChange={setBindKind} />
      </Field>
      {bind.kind === 'verb' ? (
        <Field size="sm" label={t('hud-editor:button-states-editor.label.verb')}>
          <Select
            size="sm"
            value={bind.verb}
            options={namedOptions(VERBS, VERB_NAMES, t)}
            onChange={(verb) => onChange({ bind: { kind: 'verb', verb: verb as HudButtonVerb } })}
          />
        </Field>
      ) : (
        <SlotRefField
          label={t('hud-editor:button-states-editor.label.slot')}
          value={bind.index}
          onChange={(index) => onChange({ bind: { kind: 'slot', index } })}
          slots={slots}
          glyphPacks={glyphPacks}
        />
      )}

      <Field size="sm" label={t('hud-editor:button-states-editor.label.states')}>
        <Flex direction="column" gap="2xs">
          <ButtonStateRow
            state={t(BUTTON_STATE_NAMES.idle)}
            required
            face={states.idle}
            glyphPacks={glyphPacks}
            onChange={(face) => face && onChange({ states: { ...states, idle: face } })}
          />
          {STATES.map((state) => (
            <ButtonStateRow
              key={state}
              state={t(BUTTON_STATE_NAMES[state])}
              face={states[state]}
              glyphPacks={glyphPacks}
              onChange={(face) => onChange({ states: { ...states, [state]: face } })}
            />
          ))}
        </Flex>
      </Field>
    </Box>
  );
};

export { ButtonStatesEditor };
