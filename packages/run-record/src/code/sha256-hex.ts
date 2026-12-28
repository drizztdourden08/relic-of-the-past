/* @layer shared-run @kind logic */
import { createSha256 } from './create-sha256';

const sha256Hex = (text: string): string => {
  const hasher = createSha256();
  hasher.update(new TextEncoder().encode(text));
  return hasher.hex();
};

export { sha256Hex };
