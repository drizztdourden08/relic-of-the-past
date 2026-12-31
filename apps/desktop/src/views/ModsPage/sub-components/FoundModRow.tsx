/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { ModRow } from '@app/compounds/ModRow';
import { addsParts } from '@app/mods/text/adds-parts';
import type { FoundModRowProps } from '../ModsPage.type';
import { useModRowActions } from '../behavior/useModRowActions';
import { RemoveModDialog } from './RemoveModDialog';

const noteOf = ({ level, access }: FoundModRowProps['mod']['manifest'], t: ReturnType<typeof useT>): string | null => {
  if (level === 'content') return null;
  return access.some(({ kind }) => kind !== 'game.rules') ? t('mods:level.online.note') : t(`mods:level.${level}.note`);
};

const FoundModRow = (props: FoundModRowProps) => {
  const { mod: { manifest }, place, disabled, handle } = props;
  const t = useT();
  const text = useText();
  const { turn, notes, buttons, removing, remove, stay } = useModRowActions(props);
  const { name, author, version, level, description } = manifest;
  const parts = addsParts(manifest).map(text);

  return (
    <>
      <ModRow
        name={name}
        byline={t('mods:by', { author, version })}
        level={t(`mods:level.${level}`)}
        levelNote={noteOf(manifest, t)}
        description={description}
        adds={parts.length === 0 ? null : t('mods:adds', { parts })}
        notes={notes}
        on={place !== null}
        disabled={disabled}
        onChange={turn}
        switchLabel={t('mods:on', { name })}
        asksLabel={t('mods:asks')}
        handle={handle}
        buttons={buttons}
      />
      {removing && <RemoveModDialog name={name} onRemove={remove} onCancel={stay} />}
    </>
  );
};

export { FoundModRow };
