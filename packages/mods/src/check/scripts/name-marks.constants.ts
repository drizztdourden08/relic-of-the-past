/* @layer packages @kind constants */
import type { NameMark } from './name-marks.type';

const TEXT_MARK = String.raw`\(\s*(['"\`])([^'"\`$\n]+)\1`;

const APP_NAME_MARKS: readonly NameMark[] = [
  { pattern: new RegExp(String.raw`\bapp\s*\.\s*settings\s*\.\s*(?:get|on)\s*${TEXT_MARK}`, 'g'), what: 'setting' },
  { pattern: new RegExp(String.raw`\bapp\s*\.\s*hud\s*\.\s*set\s*${TEXT_MARK}`, 'g'), what: 'value' },
  { pattern: new RegExp(String.raw`\bapp\s*\.\s*pages\s*\.\s*(?:send|on|open)\s*${TEXT_MARK}`, 'g'), what: 'page' },
  { pattern: new RegExp(String.raw`\bapp\s*\.\s*rules\s*\.\s*on\s*${TEXT_MARK}`, 'g'), what: 'message' },
  { pattern: new RegExp(String.raw`\bapp\s*\.\s*text\s*${TEXT_MARK}`, 'g'), what: 'text' },
];

const PAGE_NAME_MARKS: readonly NameMark[] = [{ pattern: new RegExp(String.raw`\bpage\s*\.\s*text\s*${TEXT_MARK}`, 'g'), what: 'text' }];

const RULE_NAME_MARKS: readonly NameMark[] = [
  { pattern: /(?<![\w.$])settings\s*\.\s*()([A-Za-z]\w*)/g, what: 'setting' },
  { pattern: new RegExp(String.raw`\bgame\s*\.\s*(?:say|line)\s*${TEXT_MARK}`, 'g'), what: 'line' },
  { pattern: new RegExp(String.raw`\bgame\s*\.\s*(?:enter|isIn)\s*${TEXT_MARK}`, 'g'), what: 'room' },
  { pattern: new RegExp(String.raw`\bgame\s*\.\s*(?:place|remove)\s*${TEXT_MARK}`, 'g'), what: 'person' },
  { pattern: new RegExp(String.raw`\bgame\s*\.\s*give\s*${TEXT_MARK}`, 'g'), what: 'item' },
  { pattern: /(?<![\w.$])settings\s*\[\s*(['"`])([^'"`$\n]+)\1/g, what: 'setting' },
];

const SPAWN_RE = /\bgame\s*\.\s*spawn\s*\(\s*(0x[0-9a-fA-F]+|\d+)\s*,/g;

const callsPattern = (names: string): RegExp => new RegExp(String.raw`(?<![\w.$'"\`-])(${names})\s*\.\s*([A-Za-z]\w*)(?:\s*\.\s*([A-Za-z]\w*))?`, 'g');

export { APP_NAME_MARKS, PAGE_NAME_MARKS, RULE_NAME_MARKS, SPAWN_RE, callsPattern };
export type { NameMark };
