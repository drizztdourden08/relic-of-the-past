/* @layer renderer-app @kind logic */
import { MODS_DIR, grantMod, listMods } from '@rotp/mods';
import { platformFiles } from '@app/storage/platform-files';
import { EXAMPLE_FILES, EXAMPLE_MOD } from './add-example-mod.constants';

const addExampleMod = async (): Promise<void> => {
  const files = platformFiles();
  await files.mkdir(`${MODS_DIR}/${EXAMPLE_MOD}/texts`);
  await Promise.all(EXAMPLE_FILES.map(async (name) => {
    const answer = await fetch(`./${MODS_DIR}/${EXAMPLE_MOD}/${name}`);
    await files.writeText(`${MODS_DIR}/${EXAMPLE_MOD}/${name}`, await answer.text());
  }));
  const example = (await listMods(files)).find(({ id }) => id === EXAMPLE_MOD);
  if (example?.ok === true) await grantMod(files, example.mod);
};

export { addExampleMod };
