/* @layer shared-game @kind data */
import type { GuideTexts } from './guide-texts.type';

const DUTCH_GUIDES: GuideTexts = {
  maidenGoOn: [
    ['Dankzij jou ontsnap ik aan de klauwen van de boze monsters. Dank je wel.'],
    ['Ganon kon het zegel van de wijzen niet alleen breken. Daarom gebruikte hij de tovenaar Agahnim.'],
    ['Met onze krachten brak hij het zegel, en daarna sloot hij ons op in deze kristallen.'],
    ['Maar Ganon had niet verwacht dat jij zo ver zou komen. Ga door en geef niet op. Haast je.'],
  ],
  maidenTower: [
    ['Bedankt dat je zo ver bent gekomen om mij te redden. Jij bent echt de Held uit de legende.'],
    ['Ganon wacht in zijn toren. Hij wil door de poort tussen de twee werelden.'],
    ['Is hij eenmaal in de Lichte Wereld, dan houdt niemand hem tegen. In deze wereld kun je hem nog vinden.'],
    ['Doe wat de barrière vraagt en ga naar deze plek: {tower}. Wij breken haar met onze kracht.'],
  ],
  sageTest: [
    ['Goed. Als proef: kun je mij dit brengen: {pendant}? Het ligt op deze plek: {dungeon}.'],
    ['Breng je het hier, dan vertel ik je meer over de legende en geef ik je iets terug.'],
    ['Ga nu op weg.'],
  ],
  sageTestAnywhere: [
    ['Goed. Als proef: kun je dit vinden en hier brengen: {pendant}?'],
    ['Dan vertel ik je meer over de legende en geef ik je iets terug.'],
  ],
  sageTestPalace: [
    ['Goed. Als proef: kun je het kwaad op deze plek verslaan: {dungeon}?'],
    ['Dan vertel ik je meer over de legende en geef ik je iets terug.'],
  ],
  sageThanks: [
    ['Oh. Je hebt het kwaad op deze plek verslagen: {dungeon}. Nu vertel ik je meer over de legende.'],
    ['Lang geleden beschermden de Ridders van Hyrule het koningshuis en bewaakten zij de Hangers.'],
    ['De meesten vielen in de grote oorlog. Onder hun nazaten moet een Held opstaan.'],
    ['Ik begrijp het. Ik geloof je. Ga de Hangers zoeken. En neem dit met je mee.'],
  ],
  sageDarkWorld: [
    ['Ik ben het, Sahasrahla. Ik spreek door telepathie over de leegte heen met je.'],
    ['Deze plek was het Gouden Land, maar boze macht maakte er de Donkere Wereld van.'],
    ['Om de Lichte Wereld te redden moet je de Gouden Kracht terugwinnen en de zeven meisjes bevrijden.'],
    ['Ze zitten in dungeons vol monsters en vallen. Zoek in beide werelden naar hen.'],
    ['Ik kan alleen op jou rekenen. Laat de wens van een oude man uitkomen.'],
  ],
  sagePearl: [
    ['Maar ik voel hoe hulpeloos je bent. Zoek eerst dit, voor je verder gaat: {item}.'],
    ['Het beschermt je tegen de magie van de Donkere Wereld, zodat je je gedaante houdt.'],
  ],
  sageCave: [['Op deze plek ligt iets verstopt: {place}. Ga het halen.']],
  tileTreasure: [
    ['Ik ben het, Sahasrahla. Als je deze tegels aanraakt, kan ik door telepathie met je praten.'],
    ['Een hint: in dit paleis zijn schatten verstopt. Zoek ze allemaal.'],
  ],
  tilePearl: [
    ['Ik ben het, Sahasrahla de oudste. Heb je dit: {item}? Zo niet, ga het dan zoeken.'],
    ['Wie het draagt, houdt zijn gedaante in de Donkere Wereld. Vergeet het niet.'],
  ],
  tileZelda: [['Kun je mij horen? Ik ben het, Zelda. Ik weet dat je je best doet, maar haast je alsjeblieft...']],
  aginahBook: [
    ['Ik ben Aginah. Ik voel iets in het Gouden Land dat de zeven wijzen verzegelden.'],
    ['Het moet een voorteken zijn van de Grote Ramp die het volk van de Hylia voorspelde.'],
    ['De profetie zegt dat de Held in de woestijn zal staan met dit: {book}.'],
    ['Daarmee kun je de taal van de Hylia lezen. Heb je het niet, ga het dan zoeken.'],
  ],
  aginahPendants: [
    ['Je hebt de drie Hangers verzameld.'],
    ['Ben jij de Held met Wijsheid, Moed en Kracht, dan is wat in het bos slaapt van jou.'],
  ],
  aginahTrials: [['Je beproevingen maakten je sterk. In jou moet het bloed van de Held stromen...']],
  pedestalAwaits: [['Ga nu naar de Verloren Bossen. In de sokkel daar rust iets dat op de ware Held wacht.']],
  pedestalStone: [
    ['Aan de vooravond van de Ramp wint de Held de tekens van deugd.'],
    ['Wat in deze steen slaapt, haalt hij er dan uit, trouw aan het geslacht van de Ridders.'],
  ],
  lastPendant: [['Dit is de laatste van de drie Hangers. In de Verloren Bossen wacht iets op je.']],
  villageLegend: {
    ask: ['De Hylia verstopten veel schatten in dit land. Een ervan slaapt diep in het bos...'],
    prompt: ['Begrijp je dat?'],
    yes: 'Ja',
    no: 'Helemaal niet',
  },
  oldManPearl: [
    ['De tovenaar bedroog de Koning. Nu wil hij de weg naar de Donkere Wereld openen.'],
    ['Voor je taak heb je dit nodig: {item}. Heb je het niet, ga het dan zoeken.'],
    ['Ik kan nu alleen je vermoeidheid verlichten... Kom gerust terug.'],
  ],
  bullyPearl: [
    ['Wat wil je? Heb je me iets te zeggen, dom konijn?'],
    ['Ik kwam hier voor de Gouden Kracht, maar nu ben ik een monster en kan ik niet terug.'],
    ['Had ik dit maar: {item}. Dan kreeg ik mijn gedaante terug. Dus wegwezen. Kssst.'],
  ],
  stumpyFlute: {
    ask: ['Hier kreeg ik deze vorm. In de andere wereld speelde ik fluit. Daar raakte ik hem kwijt...'],
    prompt: ['Zoek je mijn fluit?'],
    yes: 'Ja',
    no: 'Geen denken aan',
  },
  neighbourZora: [
    ['Hoi. Sorry voor mijn tuin, hij is wat verwilderd. Ik vertel je een mooi verhaal.'],
    ['Bij de bron van de rivier ligt een meer vol Zora\'s, maar het is moeilijk te vinden.'],
    ['Zora bewaart daar een schat. He he he. Die zou ik graag zien.'],
  ],
  gossipSwamp: [
    ['He he. Dank je. Weet je, de magie van monsters laat het regenen in het moeras.'],
    ['Het teken op de grond daar toont welke magie de regen kan stoppen.'],
  ],
  gossipSwampSecret: [
    ['He he. Dank je. Weet je, de magie van monsters laat het regenen in het moeras.'],
    ['Er is daar een teken op de grond, maar het is weggesleten. De juiste magie moet je zelf vinden.'],
  ],
  gossipSwampOpen: [['He he. Dank je. Het regent niet meer in het moeras. De ruïne daar staat open, zeggen ze.']],
  fortuneTower: [['Abracadabra. De ware Held vindt een schat in de toren op de berg.']],
};

export { DUTCH_GUIDES };
