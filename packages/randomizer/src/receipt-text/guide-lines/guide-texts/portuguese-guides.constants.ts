/* @layer shared-game @kind data */
import type { GuideTexts } from './guide-texts.type';

const PORTUGUESE_GUIDES: GuideTexts = {
  maidenGoOn: [
    ['Graças a você, escapo das garras dos monstros. Muito obrigada.'],
    ['Ganon não podia quebrar sozinho o selo dos sábios. Por isso usou o mago Agahnim.'],
    ['Com os nossos poderes ele rompeu o selo e depois nos prendeu nestes cristais.'],
    ['Mas Ganon não esperava que você chegasse tão longe. Siga em frente e não desista. Depressa.'],
  ],
  maidenTower: [
    ['Obrigada por vir tão longe para me salvar. Eu sabia: você é o Herói da lenda.'],
    ['Ganon espera na torre dele. Quer atravessar o portal que liga os dois mundos.'],
    ['Se ele entrar no Mundo da Luz, ninguém poderá detê-lo. Neste mundo você ainda pode achá-lo.'],
    ['Faça o que a barreira pede e vá a este lugar: {tower}. Vamos quebrá-la com o nosso poder.'],
  ],
  sageTest: [
    ['Bom. Como teste, você pode me trazer isto: {pendant}? Está neste lugar: {dungeon}.'],
    ['Se trouxer aqui, contarei mais sobre a lenda e lhe darei algo em troca.'],
    ['Agora, siga o seu caminho.'],
  ],
  sageTestAnywhere: [
    ['Bom. Como teste, você pode encontrar isto e me trazer: {pendant}?'],
    ['Então contarei mais sobre a lenda e lhe darei algo em troca.'],
  ],
  sageTestPalace: [
    ['Bom. Como teste, você pode vencer o mal deste lugar: {dungeon}?'],
    ['Então contarei mais sobre a lenda e lhe darei algo em troca.'],
  ],
  sageThanks: [
    ['Oh. Você venceu o mal deste lugar: {dungeon}. Agora contarei mais sobre a lenda.'],
    ['Há muito tempo, os Cavaleiros de Hyrule protegiam a realeza e guardavam os Pingentes.'],
    ['Quase todos caíram na grande guerra. Entre os descendentes deles deve surgir um Herói.'],
    ['Entendo. Acredito em você. Vá procurar os Pingentes. E leve isto com você.'],
  ],
  sageDarkWorld: [
    ['Sou eu, Sahasrahla. Falo com você através do vazio por telepatia.'],
    ['Este lugar era a Terra Dourada, mas um poder maligno fez dele o Mundo das Trevas.'],
    ['Para salvar o Mundo da Luz, recupere o Poder Dourado e resgate as sete donzelas.'],
    ['Elas estão em masmorras cheias de monstros e armadilhas. Procure nos dois mundos.'],
    ['Só posso contar com você. Por favor, realize o desejo deste velho.'],
  ],
  sagePearl: [
    ['Mas sinto que você está indefeso. Antes de seguir em frente, encontre isto: {item}.'],
    ['Isso protege você da magia do Mundo das Trevas, para que mantenha a sua forma.'],
  ],
  sageCave: [['Há algo escondido neste lugar: {place}. Vá buscar.']],
  tileTreasure: [
    ['Sou eu, Sahasrahla. Quando você toca estas placas, posso falar por telepatia.'],
    ['Uma dica: há tesouros escondidos neste palácio. Procure todos.'],
  ],
  tilePearl: [
    ['Sou eu, Sahasrahla, o ancião. Você tem isto: {item}? Se não, continue procurando.'],
    ['Quem o carrega mantém a sua forma no Mundo das Trevas. Não esqueça.'],
  ],
  tileZelda: [['Consegue me ouvir? Sou eu, Zelda. Sei que você faz o melhor que pode, mas venha depressa...']],
};

export { PORTUGUESE_GUIDES };
