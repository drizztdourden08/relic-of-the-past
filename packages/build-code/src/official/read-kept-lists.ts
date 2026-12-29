/* @layer packages @kind logic */
import { parseBuildList } from './parse-build-list';

const readKeptLists = (text: string | null): Map<string, string> => {
  try {
    const kept = JSON.parse(text ?? '{}') as Record<string, unknown>;
    const lists = Object.entries(kept).filter((entry): entry is [string, string] => typeof entry[1] === 'string' && parseBuildList(entry[1]) !== null);
    return new Map(lists);
  } catch {
    return new Map();
  }
};

export { readKeptLists };
