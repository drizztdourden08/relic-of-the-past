/* @layer shared-game @kind verbatim @source the randomizer's own receipt and pond messages, shown in the game's text box */
import type { HintTexts } from './hint-texts.type';

const PORTUGUESE_HINTS: HintTexts = {
  place: ['{place}. Conteúdo: {item}.', '{place}: {item}.'],
  giver: ['{place} tem isto: {item}.', '{place}: {item}.'],
  pair: ['{dungeon}, os dois baús do oeste: {first} e {second}.', '{dungeon}, a oeste: {first}, {second}.'],
  item: ['{item}. Esconderijo: {place}.', '{item}: {place}.'],
  owned: '{item} para {player}',
  ownedAlone: 'um item para {player}',
  far: ['{item}. Lugar no mundo de {player}: {place}.', '{item}: {place}, mundo de {player}.'],
  farGiver: ['{place}, no mundo de {player}, tem isto: {item}.', '{place}, mundo de {player}: {item}.'],
  farAlone: ['{item}. Esconderijo: o mundo de {player}.'],
  hidden: {
    owned: '{item} para outro jogador',
    ownedAlone: 'um item para outro jogador',
    far: ['{item}. Esconderijo no mundo de outro jogador: {place}.', '{item}: {place}, mundo de outro jogador.'],
    farAlone: ['{item}. Esconderijo: o mundo de outro jogador.'],
  },
  sign: {
    on: ['As placas telepáticas às vezes têm uma pista para você.'],
    full: ['Cada placa telepática tem uma pista para você.'],
  },
  fillers: [
    ['Hoje a pedra está calada. Até as pedras descansam.'],
    ['Corte bastante grama e você poderá abrir uma loja.'],
    ['Uma galinha nunca esquece um rosto. Siga em frente.'],
    ['Esta parede é mais velha que o castelo, e está melhor.'],
    ['Você leu tudo? Abrir um baú era mais rápido.'],
    ['Um herói treinou aqui. Os vasos não resistiram.'],
    ['Sente-se um pouco. O labirinto espera por você.'],
    ['Um mapa ajuda mais quando alguém olha para ele.'],
    ['Velhos heróis escreveram seus nomes aqui. A chuva os levou.'],
    ['Se você ouve água, logo terá os pés molhados.'],
  ],
};

export { PORTUGUESE_HINTS };
