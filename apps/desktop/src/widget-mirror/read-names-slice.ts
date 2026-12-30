/* @layer renderer-app @kind logic */
import { activeNamesState } from '@app/game/record-text/active-names-state';
import { arenaNamesNow } from '@app/game/record-text/arena-names';
import type { NamesSlice } from './widget-mirror.type';

const readNamesSlice = (): NamesSlice => Object.fromEntries([...activeNamesState.names, ...arenaNamesNow()]);

export { readNamesSlice };
