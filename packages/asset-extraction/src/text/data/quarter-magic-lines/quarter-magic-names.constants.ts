/* @layer shared-asset-extraction @kind verbatim @source the names in this project's own quarter magic lines, for a language set without names of its own */
import type { QuarterMagicLanguage } from './quarter-magic-lines.type';

const QUARTER_MAGIC_NAMES: Readonly<Record<QuarterMagicLanguage, Readonly<Record<string, string>>>> = {
  en: { 'magic-powder': 'Magic Powder', 'pyramid-of-power': 'Pyramid' },
  de: { 'magic-powder': 'Zauberpulver', 'pyramid-of-power': 'Pyramide' },
  es: { 'magic-powder': 'Polvo Mágico', 'pyramid-of-power': 'Pirámide' },
  fr: { 'magic-powder': 'Poudre Magique', 'pyramid-of-power': 'Pyramide' },
  it: { 'magic-powder': 'Polvere Magica', 'pyramid-of-power': 'Piramide' },
  ja: { 'magic-powder': '魔法の粉', 'pyramid-of-power': 'ピラミッド' },
  nl: { 'magic-powder': 'Magisch Poeder', 'pyramid-of-power': 'Piramide' },
  pl: { 'magic-powder': 'Magiczny Proszek', 'pyramid-of-power': 'Piramida' },
  pt: { 'magic-powder': 'Pó Mágico', 'pyramid-of-power': 'Pirâmide' },
  sv: { 'magic-powder': 'Magiskt Pulver', 'pyramid-of-power': 'Pyramiden' },
};

export { QUARTER_MAGIC_NAMES };
