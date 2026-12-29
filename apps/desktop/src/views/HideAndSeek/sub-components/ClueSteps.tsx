/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Field, Select } from '@drizztdourden08/tessera/primitives';
import type { Clue } from '@rotp/play-modes';
import { CLUE_ORDER, NO_STEP } from '../HideAndSeek.constants';
import type { RulesFormProps } from '../HideAndSeek.type';

const ClueSteps = ({ rules, onChange }: RulesFormProps) => {
  const t = useT();
  const { picture } = rules;
  const steps = picture.sizes.map((_size, at) => String(at + 1));
  const set = (clue: Clue, step: string): void => {
    const others = picture.clues.filter((one) => one.clue !== clue);
    const clues = step === NO_STEP ? others : [...others, { clue, step: Number(step) }];
    onChange({ ...rules, picture: { ...picture, clues } });
  };
  return CLUE_ORDER.map((clue) => (
    <Field key={clue} label={t(`hide-and-seek:clue.${clue}`)}>
      <Select
        value={String(picture.clues.find((one) => one.clue === clue)?.step ?? NO_STEP)}
        onChange={(step) => set(clue, step)}
        options={[
          { value: NO_STEP, label: t('hide-and-seek:clue.never') },
          ...steps.map((step) => ({ value: step, label: t('hide-and-seek:clue.from-step', { step }) })),
        ]}
      />
    </Field>
  ));
};

export { ClueSteps };
