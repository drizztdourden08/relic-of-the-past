/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Icon } from '@drizztdourden08/tessera/primitives';
import type { StudioScreenProps } from '../behavior/studio-model.type';
import { ListImport } from './ListImport';

const PackFileButtons = ({ model }: StudioScreenProps) => {
  const t = useT();
  const { host, view, actions, gameArt } = model;
  const { pack, entry } = view;
  const target = entry?.target;
  const game = target ? gameArt[target.id] : undefined;

  return (
    <>
      <Button variant="secondary" size="sm" icon={<Icon name="folder-open" />} onClick={() => void actions.openFile()}>
        {t('views-sprite-studio:packs.import')}
      </Button>
      {pack?.origin === 'mine' && target && game ? (
        <ListImport
          key={`${pack.id}/${target.id}`}
          target={target}
          game={game}
          replacement={pack.replacements.find((candidate) => candidate.target === target.id)}
          onSave={(replacement) => void actions.saveReplacement(replacement)}
        />
      ) : (
        <Button variant="secondary" size="sm" icon={<Icon name="upload" />} disabled>{t('views-sprite-studio:action.importPng')}</Button>
      )}
      <Button variant="secondary" size="sm" icon={<Icon name="download" />} disabled={!pack} onClick={() => view.openDialog('export')}>
        {t('views-sprite-studio:action.exportPack')}
      </Button>
      <Button variant="primary" size="sm" icon={<Icon name="play" />} disabled={!pack} onClick={() => pack && void host.useInGame(pack.id)}>
        {t('views-sprite-studio:action.useInGame')}
      </Button>
    </>
  );
};

export { PackFileButtons };
