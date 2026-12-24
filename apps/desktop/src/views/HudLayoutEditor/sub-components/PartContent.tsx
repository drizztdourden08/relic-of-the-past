/* @layer renderer-components @kind component */
import { use } from 'react';
import { Box, Callout, Field, Select, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { useLayoutRefs } from '@app/hud-layout-editing/layout-refs';
import { carriedGiven, partNamesOf, wouldLoop } from '@app/hud-layout-editing/part-edits';
import { withInput } from '@app/hud-layout-editing/part-inputs';
import { PartSlotsContext } from '@app/hud-layout-editing/part-slots';
import { PartInputRow } from './PartInputRow';
import type { PartContentProps } from './PartContent.type';

const PartContent = (props: PartContentProps) => {
  const t = useT();
  const { spec, onChange, scope, insideRepeat } = props;
  const { parts } = useLayoutRefs();
  const host = use(PartSlotsContext)?.part ?? null;
  const names = partNamesOf(parts).filter((name) => !wouldLoop(parts, host, name));
  const part = parts[spec.name];
  const inputs = Object.entries(part?.inputs ?? {});

  return (
    <Box className="hud-inspect__group">
      <Field size="sm" label={t('hud:schema.part-use.name')}>
        <Select
          size="sm"
          searchable
          value={spec.name}
          options={(names.includes(spec.name) ? names : [spec.name, ...names])
            .map((name) => ({ value: name, label: name }))}
          onChange={(name) => onChange({ name, with: carriedGiven(parts[name], spec.with) })}
        />
      </Field>
      {!part && (
        <Callout tone="warning" title={t('hud-editor:part-use.missing', { name: spec.name })}>
          {t('hud-editor:part-use.missing-hint')}
        </Callout>
      )}
      {part && inputs.length === 0 && <Text className="hud-editor__hint">{t('hud-editor:part-use.no-inputs')}</Text>}
      {inputs.map(([name, input]) => (
        <PartInputRow
          key={`${spec.name}.${name}`}
          name={name}
          input={input}
          value={spec.with?.[name]}
          onChange={(next) => onChange({ with: withInput(spec.with, name, next) })}
          scope={scope}
          insideRepeat={insideRepeat}
        />
      ))}
    </Box>
  );
};

export { PartContent };
