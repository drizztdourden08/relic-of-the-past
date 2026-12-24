/* @layer renderer-components @kind component */
import { Box, Button, Icon, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import {
  INPUT_NAME_STEM, addInput, freeName, isInputBound, removeInput, renameInput, setInputDefault, setInputKind,
  starterInput, starterStandard,
} from '@app/hud-layout-editing/part-edits';
import { PartInputEditor } from './PartInputEditor';
import type { PartPanelProps } from './PartBar.type';

const PartInputsPanel = (props: PartPanelProps) => {
  const t = useT();
  const { editor, opened: { name: partName, part, insideList } } = props;
  const { draft: { apply, step }, sample } = editor;
  const inputs = Object.entries(part.inputs ?? {});
  const names = inputs.map(([name]) => name);
  const refOf = (input: string) => ({ part: partName, input });

  return (
    <Box className="hud-palette">
      <Text className="hud-editor__hint">{t('hud-editor:part-inputs.intro')}</Text>
      {inputs.map(([name, input]) => (
        <PartInputEditor
          key={name}
          name={name}
          input={input}
          starter={starterStandard(input.kind, part)}
          taken={names}
          isBound={isInputBound(part, name)}
          scope={sample.dataScope}
          insideRepeat={insideList}
          onRename={(next) => step(renameInput(refOf(name), next))}
          onKind={(kind) => step(setInputKind(refOf(name), kind))}
          onDefault={(value) => apply(setInputDefault(refOf(name), value))}
          onRemove={() => step(removeInput(refOf(name)))}
        />
      ))}
      <Button
        variant="secondary"
        size="sm"
        icon={<Icon name="plus" size={14} aria-hidden />}
        onClick={() => step(addInput(
          refOf(freeName(INPUT_NAME_STEM, names, '')), { kind: 'text', default: starterInput('text') },
        ))}
      >{t('hud-editor:part-inputs.add')}</Button>
    </Box>
  );
};

export { PartInputsPanel };
