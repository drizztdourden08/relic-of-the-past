/* @layer renderer-components @kind component */
import { DialogueBrowser } from '../../../../packs/language/compounds/DialogueBrowser';
import { readLanguagePack } from '../../behavior/read-language-pack';
import { usePackRead } from '../../behavior/usePackRead';
import { ContentsStatus } from '../ContentsStatus';
import type { PackKindProps } from '../../PackContents.type';

const LanguageContents = (props: PackKindProps) => {
  const { source, words } = props;
  const { data, failure } = usePackRead(source, readLanguagePack);

  if (!data) return <ContentsStatus failure={failure} words={words} />;
  return <DialogueBrowser set={data.set} font={data.font} words={words.language} />;
};

export { LanguageContents };
