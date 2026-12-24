/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { MusicContents } from './sub-components/MusicContents';
import { CharacterContents } from './sub-components/CharacterContents';
import { LanguageContents } from './sub-components/LanguageContents';
import { HudContents } from './sub-components/HudContents';
import { NamesContents } from './sub-components/NamesContents';
import type { PackContentsProps } from './PackContents.type';
import './PackContents.css';

const PackContents = (props: PackContentsProps) => {
  const { kind, source, className } = props;

  return (
    <Box className={`pack-contents${className ? ` ${className}` : ''}`}>
      {kind === 'music' ? <MusicContents source={source} /> : null}
      {kind === 'character' ? <CharacterContents source={source} /> : null}
      {kind === 'language' ? <LanguageContents source={source} /> : null}
      {kind === 'names' ? <NamesContents source={source} /> : null}
      {kind === 'hud' ? <HudContents source={source} /> : null}
    </Box>
  );
};

export { PackContents };
