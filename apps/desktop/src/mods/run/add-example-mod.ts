/* @layer renderer-app @kind logic */
import { MODS_DIR } from '@rotp/mods';
import { platformFiles } from '@app/storage/platform-files';
import { EXAMPLE_FILES, EXAMPLE_MOD } from './add-example-mod.constants';

const addExampleMod = async (): Promise<void> => {
  const files = platformFiles();
  await files.mkdir(`${MODS_DIR}/${EXAMPLE_MOD}/texts`);
  await Promise.all(EXAMPLE_FILES.map(async (name) => {
    const answer = await fetch(`./${MODS_DIR}/${EXAMPLE_MOD}/${name}`);
    await files.writeText(`${MODS_DIR}/${EXAMPLE_MOD}/${name}`, await answer.text());
  }));
};

export { addExampleMod };
