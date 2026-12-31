/* @layer packages @kind constants */
import { FILE_SAYERS } from './file-sayers.constants';
import { MANIFEST_SAYERS } from './manifest-sayers.constants';
import { PERSON_SAYERS } from './person-sayers.constants';
import { ROOM_SAYERS } from './room-sayers.constants';
import { RULES_SAYERS } from './rules-sayers.constants';
import type { ProblemKind, Sayers } from './said.type';
import { SCRIPT_SAYERS } from './script-sayers.constants';
import { TABLE_SAYERS } from './table-sayers.constants';
import { TEXT_SAYERS } from './text-sayers.constants';

const SAYERS: Sayers<ProblemKind> = { ...MANIFEST_SAYERS, ...FILE_SAYERS, ...SCRIPT_SAYERS, ...RULES_SAYERS, ...TEXT_SAYERS, ...ROOM_SAYERS, ...PERSON_SAYERS, ...TABLE_SAYERS };

export { SAYERS };
