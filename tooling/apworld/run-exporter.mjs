/* @layer tooling-scripts @kind logic */
import { createSsrServer } from '@rotp/ssr-server';
import { ROOT } from './apworld.constants.mjs';
import { readExportMessages } from './read-export-messages.mjs';

const BARREL = '/packages/randomizer/src/archipelago/index.ts';
const RACE_BARREL = '/packages/race-lobby/src/index.ts';

const runExporter = async ({ moduleName, appVersion }) => {
  const server = await createSsrServer(ROOT);
  try {
    const {
      exportRotpWorld, setExportOptionMessages, AP_GAME, AP_WORLD_VERSION, SUPPORTED_AP_VERSIONS,
    } = await server.ssrLoadModule(BARREL);
    const { archipeliaWorldOf, checkWorld, WORLD_FILE } = await server.ssrLoadModule(RACE_BARREL);
    setExportOptionMessages(readExportMessages());
    const checked = checkWorld(archipeliaWorldOf({ gameName: AP_GAME, appVersion, apworld: { folder: moduleName, version: AP_WORLD_VERSION } }));
    if (!checked.ok) throw new Error(`The Archipelia world is not valid: ${JSON.stringify(checked.problems)}`);
    return {
      files: exportRotpWorld(),
      game: AP_GAME,
      worldVersion: AP_WORLD_VERSION,
      apVersions: [...SUPPORTED_AP_VERSIONS],
      archipelia: { file: WORLD_FILE, world: checked.world },
    };
  } finally {
    await server.close();
  }
};

export { runExporter };
