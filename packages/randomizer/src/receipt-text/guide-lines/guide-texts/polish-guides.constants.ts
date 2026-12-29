/* @layer shared-game @kind data */
import type { GuideTexts } from './guide-texts.type';

const POLISH_GUIDES: GuideTexts = {
  maidenGoOn: [
    ['Dzięki tobie wyrwę się ze szponów potworów. Dziękuję.'],
    ['Ganon nie mógł sam złamać pieczęci mędrców. Dlatego posłużył się czarodziejem Agahnimem.'],
    ['Naszą mocą skruszył pieczęć, a potem zamknął nas w tych kryształach.'],
    ['Ale Ganon nie przewidział, że zajdziesz tak daleko. Idź dalej i nie trać ducha. Pospiesz się.'],
  ],
  maidenTower: [
    ['Dziękuję, że przybywasz z tak daleka, by mnie uratować. Jesteś Bohaterem z legendy.'],
    ['Ganon czeka w swojej wieży. Chce przejść przez bramę między dwoma światami.'],
    ['Gdy wejdzie do Świata Światła, nikt go nie zatrzyma. W tym świecie wciąż możesz go znaleźć.'],
    ['Spełnij to, czego żąda bariera, i idź w to miejsce: {tower}. Złamiemy ją naszą mocą.'],
  ],
  sageTest: [
    ['Dobrze. Na próbę: czy przyniesiesz mi to: {pendant}? Szukaj w tym miejscu: {dungeon}.'],
    ['Jeśli to przyniesiesz, opowiem ci więcej o legendzie i dam ci coś w zamian.'],
    ['A teraz ruszaj w drogę.'],
  ],
  sageTestAnywhere: [
    ['Dobrze. Na próbę: czy znajdziesz to i mi przyniesiesz: {pendant}?'],
    ['Wtedy opowiem ci więcej o legendzie i dam ci coś w zamian.'],
  ],
  sageTestPalace: [
    ['Dobrze. Na próbę: czy pokonasz zło w tym miejscu: {dungeon}?'],
    ['Wtedy opowiem ci więcej o legendzie i dam ci coś w zamian.'],
  ],
  sageThanks: [
    ['Och. Zło w tym miejscu zostało pokonane: {dungeon}. Teraz opowiem ci więcej o legendzie.'],
    ['Dawno temu Rycerze Hyrule chronili ród królewski i strzegli Wisiorów.'],
    ['Większość z nich padła w wielkiej wojnie. Wśród ich potomków musi się pojawić Bohater.'],
    ['Rozumiem. Wierzę ci. Idź szukać Wisiorów. I weź to ze sobą.'],
  ],
  sageDarkWorld: [
    ['To ja, Sahasrahla. Mówię do ciebie przez pustkę za pomocą telepatii.'],
    ['To miejsce było Złotą Krainą, ale zła moc zmieniła je w Świat Ciemności.'],
    ['Aby ocalić Świat Światła, odzyskaj Złotą Moc i uratuj siedem dziewcząt.'],
    ['Są w lochach pełnych potworów i pułapek. Szukaj ich w obu światach.'],
    ['Mogę liczyć tylko na ciebie. Proszę, spełnij życzenie starego człowieka.'],
  ],
  sagePearl: [
    ['Ale czuję twoją bezradność. Zanim pójdziesz dalej, znajdź to: {item}.'],
    ['To ochroni cię przed magią Świata Ciemności i zachowasz swoją postać.'],
  ],
  sageCave: [['Coś jest ukryte w tym miejscu: {place}. Idź i weź to.']],
  tileTreasure: [
    ['To ja, Sahasrahla. Gdy dotykasz tych płyt, mogę mówić do ciebie telepatycznie.'],
    ['Oto wskazówka: w tym pałacu ukryto skarby. Znajdź je wszystkie.'],
  ],
  tilePearl: [
    ['To ja, Sahasrahla, starszy wioski. Czy masz to: {item}? Jeśli nie, szukaj dalej.'],
    ['Kto to nosi, zachowuje swoją postać w Świecie Ciemności. Nie zapomnij o tym.'],
  ],
  tileZelda: [['Słyszysz mnie? To ja, Zelda. Wiem, że robisz, co możesz, ale proszę, pospiesz się...']],
  aginahBook: [
    ['Jestem Aginah. Czuję, że w Złotej Krainie coś się budzi.'],
    ['To musi być omen Wielkiego Kataklizmu, który przepowiedział lud Hylian.'],
    ['Przepowiednia mówi, że Bohater stanie na pustyni i będzie miał to: {book}.'],
    ['Dzięki temu odczytasz język Hylian. Jeśli tego nie masz, szukaj dalej.'],
  ],
  aginahPendants: [
    ['Masz już wszystkie trzy Wisiory.'],
    ['Jeśli jesteś Bohaterem o Mądrości, Odwadze i Mocy, to, co śpi w lesie, będzie twoje.'],
  ],
  aginahTrials: [['Próby dodały ci sił. W twoich żyłach musi płynąć krew Bohatera...']],
  pedestalAwaits: [['Idź do Zagubionego Lasu. To, co spoczywa w piedestale, czeka na Bohatera.']],
  pedestalStone: [
    ['W przeddzień Kataklizmu Bohater zdobywa symbole cnoty.'],
    ['To, co śpi w tym kamieniu, wtedy wydobędzie, wierny rodowi Rycerzy.'],
  ],
  lastPendant: [['To ostatni z trzech Wisiorów. Coś czeka na ciebie w Zagubionym Lesie.']],
  villageLegend: {
    ask: ['Hylianie ukryli w tej krainie wiele skarbów. Jeden z nich śpi głęboko w lesie...'],
    prompt: ['Rozumiesz?'],
    yes: 'Tak',
    no: 'Ani trochę',
  },
  oldManPearl: [
    ['Czarodziej oszukał Króla, a teraz próbuje otworzyć drogę do Świata Ciemności.'],
    ['Do swojej misji potrzebujesz tego: {item}. Jeśli tego nie masz, szukaj dalej.'],
    ['Teraz mogę tylko ukoić twoje zmęczenie... Wracaj, kiedy chcesz.'],
  ],
  bullyPearl: [
    ['Czego chcesz? Masz mi coś do powiedzenia, głupi króliku?'],
    ['Przybyłem tu po Złotą Moc, a teraz jestem dziwadłem i nie mogę wrócić.'],
    ['Gdybym to miał: {item}. Odzyskałbym swoją postać. Zjeżdżaj. Sio.'],
  ],
  stumpyFlute: {
    ask: ['Tutaj zmieniłem się w to drzewo. W tamtym świecie zgubiłem swój flet...'],
    prompt: ['Poszukasz mojego fletu?'],
    yes: 'Tak',
    no: 'Nie ma mowy',
  },
  neighbourZora: [
    ['Cześć. Wybacz, ogród mi trochę zarósł. Opowiem ci ciekawą historię.'],
    ['U źródeł rzeki jest jezioro pełne Zor, ale trudno je znaleźć.'],
    ['Zora trzyma tam skarb. He he he. Chętnie bym go zobaczył.'],
  ],
  gossipSwamp: [
    ['He he. Dziękuję. Tak naprawdę to magia potworów sprowadza deszcz na bagno.'],
    ['Znak na ziemi pokazuje tam, jakiej magii potrzebujesz. Wtedy deszcz może ustanie.'],
  ],
  gossipSwampSecret: [
    ['He he. Dziękuję. Tak naprawdę to magia potworów sprowadza deszcz na bagno.'],
    ['Na ziemi jest tam znak, ale już się zatarł. Właściwą magię musisz znaleźć sam.'],
  ],
  gossipSwampOpen: [['He he. Dziękuję. Na bagnie już nie pada. Mówią, że ruiny stoją otworem.']],
  fortuneTower: [['Abrakadabra. Prawdziwy Bohater znajdzie skarb w wieży na górze.']],
};

export { POLISH_GUIDES };
