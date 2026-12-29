/* @layer shared-hud @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { asJson } from './as-json';

const NAME_ISSUES = {
  unknownType: (type: unknown) => msg('hud:issue.unknown-type', { type: asJson(type) }),
  usedTwice: (id: string) => msg('hud:issue.used-twice', { id }),
  usedTwiceInPart: (id: string) => msg('hud:issue.used-twice-in-part', { id }),
  pageTwice: (id: string) => msg('hud:issue.page-twice', { id }),
  listTwice: (name: string) => msg('hud:issue.list-twice', { name }),
  idChars: () => msg('hud:issue.id-chars'),
  partName: () => msg('hud:issue.part-name'),
  inputName: () => msg('hud:issue.input-name'),
  noName: (name: string) => msg('hud:issue.no-name', { name }),
  noNode: (id: string) => msg('hud:issue.no-node', { id }),
  noScreenNode: (id: string) => msg('hud:issue.no-screen-node', { id }),
  noPage: (id: string) => msg('hud:issue.no-page', { id }),
  noPanel: (id: string) => msg('hud:issue.no-panel', { id }),
  noChoice: (id: string) => msg('hud:issue.no-choice', { id }),
  choiceName: () => msg('hud:issue.choice-name'),
  noColour:(name: string) => msg('hud:issue.no-colour', { name }),
  noPicture: (name: string) => msg('hud:issue.no-picture', { name }),
  noPart: (name: string) => msg('hud:issue.no-part', { name }),
  noInput: (part: string, input: string) => msg('hud:issue.no-input', { part, input }),
  inputNeeded: (part: string) => msg('hud:issue.input-needed', { part }),
  noVariable: (name: string) => msg('hud:issue.no-variable', { name }),
  noVariableHint: (name: string, hint: string) => msg('hud:issue.no-variable-hint', { name, hint }),
};

export { NAME_ISSUES };
