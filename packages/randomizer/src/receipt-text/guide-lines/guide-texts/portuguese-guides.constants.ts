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
  aginahBook: [
    ['Eu sou Aginah. Sinto algo na Terra Dourada que os sete sábios selaram.'],
    ['Deve ser um presságio do Grande Cataclismo previsto pelo povo de sangue hyliano.'],
    ['A profecia diz que o Herói estará no deserto com isto: {book}.'],
    ['Assim você poderá ler a língua dos Hylia. Se não o tem, continue procurando.'],
  ],
  aginahPendants: [
    ['Você reuniu os três Pingentes.'],
    ['Se você é mesmo o Herói, o que dorme na floresta será seu.'],
  ],
  aginahTrials: [['As provações deixaram você mais forte. O sangue do Herói deve correr em suas veias...']],
  pedestalAwaits: [['Agora vá ao Bosque Perdido. Algo repousa no pedestal e espera o verdadeiro Herói.']],
  pedestalStone: [
    ['Na véspera do Cataclismo o Herói conquista os símbolos da virtude.'],
    ['O que dorme nesta pedra ele tomará, fiel à linhagem dos Cavaleiros.'],
  ],
  lastPendant: [['Este é o último dos três Pingentes. Algo espera por você no Bosque Perdido.']],
  villageLegend: {
    ask: ['Os Hylia esconderam muitos tesouros nesta terra. Um deles dorme na floresta...'],
    prompt: ['Você entende?'],
    yes: 'Sim',
    no: 'Nem um pouco',
  },
  oldManPearl: [
    ['O mago enganou o Rei e agora tenta abrir o caminho para o Mundo das Trevas.'],
    ['Para a sua missão você precisa disto: {item}. Se não o tem, procure.'],
    ['Agora só posso aliviar o seu cansaço... Volte quando quiser.'],
  ],
  bullyPearl: [
    ['O que você quer? Tem algo para me dizer, coelho bobo?'],
    ['Vim buscar o Poder Dourado, mas agora sou um monstro e não posso voltar.'],
    ['Se eu tivesse isto: {item}. Teria a minha forma de volta. Então cai fora. Xô.'],
  ],
  stumpyFlute: {
    ask: ['Aqui fiquei com esta forma. No outro mundo eu tocava flauta. Eu a perdi lá...'],
    prompt: ['Você procura a minha flauta?'],
    yes: 'Sim',
    no: 'De jeito nenhum',
  },
  neighbourZora: [
    ['Oi. Desculpe o meu quintal cheio de mato. Vou contar uma história interessante.'],
    ['Na nascente do rio há um lago cheio de Zoras, mas é difícil de achar.'],
    ['Zora guarda um tesouro lá. He he he. Eu adoraria ver.'],
  ],
  gossipSwamp: [
    ['He he. Obrigado. Na verdade, a magia dos monstros faz chover no pântano.'],
    ['Lá a marca no chão mostra de qual magia você precisa. Então a chuva talvez pare.'],
  ],
  gossipSwampSecret: [
    ['He he. Obrigado. Na verdade, a magia dos monstros faz chover no pântano.'],
    ['Lá há uma marca no chão, mas está gasta. A magia certa você precisa achar sozinho.'],
  ],
  gossipSwampOpen: [['He he. Obrigado. Parou de chover no pântano. Dizem que as ruínas estão abertas.']],
  fortuneTower: [['Abracadabra. O verdadeiro Herói achará um tesouro na torre da montanha.']],
};

export { PORTUGUESE_GUIDES };
