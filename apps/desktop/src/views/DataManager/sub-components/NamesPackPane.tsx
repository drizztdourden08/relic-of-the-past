/* @layer renderer-components @kind component */
import { useState } from 'react';
import { NamesFromPatch } from './language-manager/NamesFromPatch';
import { NamesPackList } from './NamesPackList';
import type { NamesPackPaneProps } from './NamesPackPane.type';
import { PackageNamesDialog } from './PackageNamesDialog';

const NamesPackPane = ({ sets, selectedSet, onSaved, ...list }: NamesPackPaneProps) => {
  const [packaging, setPackaging] = useState(false);
  const [fromPatch, setFromPatch] = useState(false);

  return (
    <>
      <NamesPackList {...list} canPackage={sets.length > 0} onPackage={() => setPackaging(true)} onFromPatch={() => setFromPatch(true)} />
      <PackageNamesDialog open={packaging} sets={sets} initialSetId={selectedSet} onClose={() => setPackaging(false)} onSaved={onSaved} />
      <NamesFromPatch open={fromPatch} sets={sets} onClose={() => setFromPatch(false)} onSaved={onSaved} />
    </>
  );
};

export { NamesPackPane };
