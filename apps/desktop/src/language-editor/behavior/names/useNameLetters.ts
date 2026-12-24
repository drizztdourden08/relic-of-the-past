/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { closestLetters, fitMenuName, menuReader, strangeLetters } from '@rotp/languages';
import type { GlyphReader } from '@rotp/languages';

const useNameLetters = (base: string, menu: string | null, reader: GlyphReader | null) => {
  const { written, strangers } = useMemo(() => {
    if (reader === null) return { written: base, strangers: [] };
    const closest = closestLetters(base, reader);
    return { written: closest, strangers: strangeLetters(closest, reader) };
  }, [base, reader]);

  const { menuWritten, menuFit } = useMemo(() => {
    if (menu === null) return { menuWritten: null, menuFit: null };
    const closest = closestLetters(menu, menuReader);
    return { menuWritten: closest, menuFit: fitMenuName(closest) };
  }, [menu]);

  return { written, strangers, menuWritten, menuFit };
};

export { useNameLetters };
