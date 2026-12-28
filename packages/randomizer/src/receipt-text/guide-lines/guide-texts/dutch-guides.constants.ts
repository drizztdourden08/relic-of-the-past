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
    ['Is hij eenmaal in de Lichtwereld, dan houdt niemand hem tegen. In deze wereld kun je hem nog vinden.'],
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
    ['Deze plek was het Gouden Land, maar boze macht maakte er de Duistere Wereld van.'],
    ['Om de Lichtwereld te redden moet je de Gouden Kracht terugwinnen en de zeven meisjes bevrijden.'],
    ['Ze zitten in kerkers vol monsters en vallen. Zoek in beide werelden naar hen.'],
    ['Ik kan alleen op jou rekenen. Laat de wens van een oude man uitkomen.'],
  ],
  sagePearl: [
    ['Maar ik voel hoe hulpeloos je bent. Zoek eerst dit, voor je verder gaat: {item}.'],
    ['Het beschermt je tegen de magie van de Duistere Wereld, zodat je je gedaante houdt.'],
  ],
  sageCave: [['Op deze plek ligt iets verstopt: {place}. Ga het halen.']],
  tileTreasure: [
    ['Ik ben het, Sahasrahla. Als je deze tegels aanraakt, kan ik door telepathie met je praten.'],
    ['Een hint: in dit paleis zijn schatten verstopt. Zoek ze allemaal.'],
  ],
  tilePearl: [
    ['Ik ben het, Sahasrahla de oudste. Heb je dit: {item}? Zo niet, ga het dan zoeken.'],
    ['Wie het draagt, houdt zijn gedaante in de Duistere Wereld. Vergeet het niet.'],
  ],
  tileZelda: [['Kun je mij horen? Ik ben het, Zelda. Ik weet dat je je best doet, maar haast je alsjeblieft...']],
};

export { DUTCH_GUIDES };
