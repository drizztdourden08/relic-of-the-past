/* @layer shared-storage @kind logic */
import type { PackTextLimits } from './pack-texts.type';

const isText = (value: unknown, max: number): boolean => typeof value === 'string' && value.length <= max;

const hasPackTexts = (value: Record<string, unknown>, limits: PackTextLimits): boolean => {
  const { name, author, version, license, description } = value;
  const { short, description: long } = limits;
  return isText(name, short) && String(name).trim() !== ''
    && isText(author, short) && isText(version, short) && isText(license, short) && isText(description, long);
};

export { hasPackTexts };
