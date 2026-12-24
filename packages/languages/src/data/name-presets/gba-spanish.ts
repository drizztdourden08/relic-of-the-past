/* @layer shared-game @kind data */
import type { FamilyNames } from '../../names-pack/names-pack.type';

const GBA_SPANISH: FamilyNames = {
  bow: { base: 'Arco', grammar: { gender: 'm' } },
  hookshot: { base: 'Gancho', grammar: { gender: 'm' } },
  mushroom: { base: 'Seta', grammar: { gender: 'f' } },
  'magic-powder': { base: 'Polvos Mágicos', forms: { menu: 'POLVOS MAGICOS' }, grammar: { gender: 'm', number: 'pl' } },
  'fire-rod': { base: 'Cetro de Fuego', grammar: { gender: 'm' } },
  'ice-rod': { base: 'Cetro de Hielo', grammar: { gender: 'm' } },
  ether: { base: 'Helada', grammar: { gender: 'f' } },
  quake: { base: 'Temblor', grammar: { gender: 'm' } },
  lamp: { base: 'Linterna', grammar: { gender: 'f' } },
  hammer: { base: 'Martillo Mágico', forms: { menu: 'MARTILLO MAGICO' }, grammar: { gender: 'm' } },
  flute: { base: 'Ocarina', grammar: { gender: 'f' } },
  'bug-net': { base: 'Red', grammar: { gender: 'f' } },
  'book-of-mudora': { base: 'Libro de Mudora', grammar: { gender: 'm' } },
  shovel: { base: 'Pala', grammar: { gender: 'f' } },
  'cane-of-somaria': { base: 'Vara de Somaria', grammar: { gender: 'f' } },
  'cane-of-byrna': { base: 'Vara de Byrna', grammar: { gender: 'f' } },
  cape: { base: 'Capa Mágica', forms: { menu: 'CAPA MAGICA' }, grammar: { gender: 'f' } },
  bottle: { base: 'Botella', grammar: { gender: 'f' } },
  'red-potion': { base: 'Poción Roja', forms: { menu: 'POCION ROJA' }, grammar: { gender: 'f' } },
  'green-potion': { base: 'Poción Verde', forms: { menu: 'POCION VERDE' }, grammar: { gender: 'f' } },
  'blue-potion': { base: 'Poción Azul', forms: { menu: 'POCION AZUL' }, grammar: { gender: 'f' } },
  fairy: { base: 'Hada', grammar: { gender: 'f' } },
  bee: { base: 'Abeja', grammar: { gender: 'f' } },
  'good-bee': { base: 'Abeja Dorada', grammar: { gender: 'f' } },
  'magic-mirror': { base: 'Espejo Mágico', forms: { menu: 'ESPEJO MAGICO' }, grammar: { gender: 'm' } },
  'silver-arrows': { base: 'Flechas de Plata', grammar: { gender: 'f', number: 'pl' } },
};

export { GBA_SPANISH };
