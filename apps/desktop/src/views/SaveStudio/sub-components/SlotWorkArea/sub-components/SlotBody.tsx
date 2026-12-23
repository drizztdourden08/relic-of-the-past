/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { getSpritesBase } from '@rotp/game-data';
import { FileTab } from '../../FileTab';
import type { SlotBodyProps } from '../SlotWorkArea.type';

const SlotBody = ({ found, actions, session, Body, focus, onGoTo, tabOf, onDialog, onImport }: SlotBodyProps) => {
  const { group, entry } = found;
  const { profile, locked } = group;
  const { busy, renameFile } = actions;
  const { draft, warnings, change } = session;
  const target = useMemo(() => ({ profileId: profile.id, slot: entry.slot }), [profile.id, entry.slot]);

  if (Body !== null && draft !== null) {
    return (
      <Body
        block={draft.block}
        base={draft.base}
        readOnly={locked}
        warnings={warnings}
        change={change}
        spritesBase={getSpritesBase()}
        focus={focus}
        onGoTo={onGoTo}
        tabOf={tabOf}
      />
    );
  }

  return (
    <FileTab
      profileName={profile.name}
      entry={entry}
      locked={locked}
      busy={busy}
      onRename={(name) => { void renameFile(target, name); }}
      onCreate={() => onDialog({ type: 'create', target })}
      onDuplicate={() => onDialog({ type: 'duplicate', source: target })}
      onImport={() => onImport(target)}
      onErase={() => onDialog({ type: 'erase', target })}
    />
  );
};

export { SlotBody };
