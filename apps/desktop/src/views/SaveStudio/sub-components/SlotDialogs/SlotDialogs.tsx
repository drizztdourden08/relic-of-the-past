/* @layer renderer-components @kind component */
import { findSlot } from '../../behavior/find-slot';
import { ConfirmDialogs } from './sub-components/ConfirmDialogs';
import { CreateFileDialog } from './sub-components/CreateFileDialog';
import { DuplicateDialog } from './sub-components/DuplicateDialog';
import { ImportDialog } from './sub-components/ImportDialog';
import type { SlotDialogsProps } from './SlotDialogs.type';

const SlotDialogs = ({ dialog, groups, actions, onClose }: SlotDialogsProps) => {
  if (dialog.type === 'create') {
    const { target } = dialog;
    return (
      <CreateFileDialog
        file={target.slot + 1}
        onCreate={(name) => { onClose(); void actions.createFile(target, name); }}
        onClose={onClose}
      />
    );
  }

  if (dialog.type === 'duplicate') {
    const { source } = dialog;
    return (
      <DuplicateDialog
        source={source}
        groups={groups}
        onDuplicate={(target) => { onClose(); void actions.duplicateFile(source, target); }}
        onClose={onClose}
      />
    );
  }

  if (dialog.type === 'import') {
    const { target, source } = dialog;
    return (
      <ImportDialog
        source={source}
        file={target.slot + 1}
        replaced={findSlot(groups, target)?.entry ?? null}
        onImport={(from) => { onClose(); void actions.importFile(target, source, from); }}
        onClose={onClose}
      />
    );
  }

  return (
    <ConfirmDialogs
      dialog={dialog}
      groups={groups}
      onErase={(target) => { onClose(); void actions.eraseFile(target); }}
      onRestore={() => {
        onClose();
        if (dialog.type === 'restore') void actions.restoreCopy(dialog.profileId, dialog.backup);
      }}
      onClose={onClose}
    />
  );
};

export { SlotDialogs };
