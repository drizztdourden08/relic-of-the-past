/* @layer shared-game @kind verbatim @source the words of the people who give an item in a seed, shown in the game's text box */
import type { GiverTexts } from './giver-texts.type';

const PORTUGUESE_GIVERS: GiverTexts = {
  uncle: [
    ['Ahh... Eu não queria envolver você nisto... Eu disse para ficar em casa...'],
    ['Pegue isto e escute: {item}.', '{item}. Pegue e escute.'],
    ['A espada pode concentrar sua força: segure o golpe e depois solte.'],
    ['Você consegue! Salve a Princesa... Zelda é a sua... ...'],
  ],
  zoraGreets: {
    ask: ['Uá ha ha! O que você quer, homenzinho? Tem algo para me pedir?'],
    prompt: ['O que você quer?'],
    yes: 'O que você vende?',
    no: 'Só passei aqui',
  },
  zoraPrice: {
    ask: ['Uá ha ha! Aqui nada é de graça. Por {price} Rupias: {item}.', 'Por {price} Rupias: {item}.'],
    prompt: ['O que você faz?'],
    yes: 'Pagar {price} Rupias',
    no: 'Deixar para lá',
  },
  zoraFree: {
    ask: ['Uá ha ha! Hoje não peço nada por isto: {item}.', 'Isto é de graça: {item}.'],
    prompt: ['O que você faz?'],
    yes: 'Aceitar',
    no: 'Deixar para lá',
  },
  zoraSells: [
    ['Uá ha ha! Aqui está: {item}. E você ganha um brinde.', 'Aqui está: {item}.'],
    ['Você pode usar os caminhos mágicos da água. Eles ligam lagos e rios.'],
    ['Se vir um redemoinho, mergulhe. Quem sabe onde você vai sair!'],
  ],
  sickKid: [
    ['Não posso sair porque estou doente... Cof, cof...'],
    ['Dizem que este resfriado vem do ar ruim da montanha... Snif...'],
    ['Tenho isto para você: {item}. Na cama não uso.', 'Isto é para você: {item}.'],
  ],
  oldMan: [
    ['As donzelas perdidas ainda estão vivas. Creio que um Herói vai salvá-las...'],
    ['Uhh... Falo demais. Obrigado pela bondade com um velho como eu.'],
    ['Uhh... Eu queria lhe dar isto: {item}.', 'Isto é para você: {item}.'],
  ],
  stumpy: [['Então eu lhe dou isto: {item}. Boa sorte!', 'Isto é para você: {item}.']],
  mazeStart: [['Bem-vindo ao labirinto. Chegue ao fim em {seconds} segundos e ganhe isto: {item}.', 'Ao fim em {seconds} segundos, e é seu: {item}.'], ['O tempo começa agora. Vá!']],
  mazeRace: [['Você conseguiu! Parabéns! Este é o seu prêmio: {item}!', 'Parabéns! É seu: {item}!']],
  merchantOffers: {
    ask: ['Venha ver! À venda por apenas {price} Rupias: {item}!', 'Por {price} Rupias: {item}!'],
    prompt: ['Interessado?'],
    yes: 'Vou levar',
    no: 'Não preciso',
  },
  merchantFree: {
    ask: ['Venha ver! Isto não custa nada: {item}!', 'Isto é de graça: {item}!'],
    prompt: ['Interessado?'],
    yes: 'Vou levar',
    no: 'Não preciso',
  },
  merchantSoldOut: [['Vendi tudo. Volte mais tarde, está bem?']],
  smithsWelcome: {
    ask: ['Ei, você! Bem-vindo! Peça o que quiser!'],
    prompt: ['O que você quer?'],
    yes: 'Façam algo para mim',
    no: 'Só estou de passagem',
  },
  smithsAlone: [['Se o meu parceiro voltar, poderemos trabalhar de novo. Sozinho não posso fazer nada.']],
  smithsTogether: [
    ['Oh! Que dia feliz! Você achou o meu parceiro! Estamos muito contentes...'],
    ['Volte aqui! Então faremos algo para você!'],
  ],
  smithsOffer: {
    ask: ['Nós fazemos isto para você: {item}. Grande desconto! Só 10 Rupias!', 'Por 10 Rupias: {item}!'],
    prompt: ['Negócio fechado?'],
    yes: 'Pagar 10 Rupias',
    no: 'Um momento',
  },
  smithsAskAgain: { ask: ['Tem certeza?'], prompt: ['Tem certeza?'], yes: 'Sim', no: 'Mudei de ideia' },
  smithsDone: [['O trabalho está pronto: {item}! Tome!', 'Está pronto: {item}!']],
  generousGuy: [['Pegue isto, mas não conte a ninguém: {item}. Fica entre nós!', 'Pegue: {item}. Fica entre nós!']],
  capeSign: [['A quem usar a Capa eu darei isto: {item}.', 'Para quem usar a Capa: {item}.']],
  tablet: [['Erga a Espada Mestra e você receberá isto: {item}.', 'Erga a Espada Mestra: {item}.']],
  bombShop: [['Mercadoria fresca no balcão! Compre, senhor, por favor!']],
  bombShopWithSuperBomb: [
    ['Mercadoria fresca no balcão! Compre, senhor, por favor!'],
    ['Também tenho uma Super Bomba nova por apenas 100 Rupias! Compre também!'],
  ],
};

export { PORTUGUESE_GIVERS };
