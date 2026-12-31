/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { ModRow } from '@app/compounds/ModRow';
import { addsParts } from '@app/mods/text/adds-parts';
import type { FoundModRowProps } from '../ModsPage.type';
import { useModRowActions } from '../behavior/useModRowActions';
import { RemoveModDialog } from './RemoveModDialog';

const FoundModRow = (props: FoundModRowProps) => {
  const { mod: { manifest }, place, count, disabled } = props;
  const t = useT();
  const text = useText();
  const { turn, notes, buttons, removing, remove, stay } = useModRowActions(props);
  const { name, author, version, level, description, access } = manifest;
  const parts = addsParts(manifest).map(text);

  return (
    <>
      <ModRow
        name={name}
        byline={t('mods:by', { author, version })}
        level={t(`mods:level.${level}`)}
        levelNote={access.some(({ kind }) => kind !== 'game.rules') ? t('mods:level.online.note') : t(`mods:level.${level}.note`)}
        description={description}
        adds={parts.length === 0 ? null : t('mods:adds', { parts })}
        place={place === null || count < 2 ? null : t('mods:place', { place, count })}
        notes={notes}
        on={place !== null}
        disabled={disabled}
        onChange={turn}
        switchLabel={t('mods:on')}
        buttons={buttons}
      />
      {removing && <RemoveModDialog name={name} onRemove={remove} onCancel={stay} />}
    </>
  );
};

export { FoundModRow };
