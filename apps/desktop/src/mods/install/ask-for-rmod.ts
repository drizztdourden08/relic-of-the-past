/* @layer renderer-app @kind logic */
import { claimsOfRmod } from '@rotp/mods';
import type { OpenedRmod } from '@rotp/mods';
import { modQuestions } from './mod-questions';

const askForRmod = async (opened: OpenedRmod): Promise<void> => {
  modQuestions.ask({ mod: opened.mod, opened, claims: await claimsOfRmod(opened) });
};

export { askForRmod };
