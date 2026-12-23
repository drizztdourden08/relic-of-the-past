/* @layer shared-game @kind constants */
import type { ArticleKey } from './rules-fr.type';

const ARTICLES: Record<string, Record<ArticleKey, string>> = {
  def: { m: 'le ', f: 'la ', el: "l'", pl: 'les ' },
  indef: { m: 'un ', f: 'une ', el: '', pl: 'des ' },
  de: { m: 'du ', f: 'de la ', el: "de l'", pl: 'des ' },
  a: { m: 'au ', f: 'à la ', el: "à l'", pl: 'aux ' },
};

const PLURAL_END = /[sxz]$/i;

export { ARTICLES, PLURAL_END };
