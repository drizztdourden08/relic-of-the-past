/* @layer shared-game @kind data */
import type { GuideTexts } from './guide-texts.type';

const ENGLISH_GUIDES: GuideTexts = {
  maidenGoOn: [
    ['Because of you, I can escape from the clutches of the evil monsters. Thank you.'],
    ['Ganon could not break the seal of the wise men alone. So he used the wizard Agahnim.'],
    ['He cracked the seal with our powers and sealed us inside of these crystals.'],
    ['But Ganon did not plan on you getting this far. Go on, and do not lose heart. Please hurry.'],
  ],
  maidenTower: [
    ['Thank you for coming so far to rescue me. As I thought, you are the legendary Hero.'],
    ['Ganon waits inside of his tower to pass through the gate between the two worlds.'],
    ['Once he enters the Light World, nobody can stop him. In this world you can still find him.'],
    ['Do what the barrier asks and go to this place: {tower}. We will break it with our power.'],
  ],
  sageTest: [
    ['Good. As a test, can you bring me this: {pendant}? It lies in this place: {dungeon}.'],
    ['If you bring it here, I will tell you more of the legend and give you something in return.'],
    ['Now, go forward to that place.'],
  ],
  sageTestAnywhere: [
    ['Good. As a test, can you find this and bring it here: {pendant}?'],
    ['Then I will tell you more of the legend and give you something in return.'],
  ],
  sageTestPalace: [
    ['Good. As a test, can you defeat the evil in this place: {dungeon}?'],
    ['Then I will tell you more of the legend and give you something in return.'],
  ],
  sageThanks: [
    ['Oh. You defeated the evil in this place: {dungeon}. Now I will tell you more of the legend.'],
    ['Long ago the Knights Of Hyrule protected the royalty and guarded the Pendants.'],
    ['Most of them fell in the great war. Among their descendants a Hero must appear.'],
    ['I see. I believe you. Go and find the Pendants. And carry this with you.'],
  ],
  sageDarkWorld: [
    ['It is I, Sahasrahla. I am speaking to you across the void through telepathy.'],
    ['This place was the Golden Land, but evil power turned it into the Dark World.'],
    ['To save the Light World, you must win back the Golden Power and rescue the seven maidens.'],
    ['They are locked in dungeons full of evil creatures and traps. Search both worlds for them.'],
    ['I can rely on only you. Please make this old man\'s wish come true.'],
  ],
  sagePearl: [
    ['But I sense your helplessness. Before you go any further, find this: {item}.'],
    ['It will protect you from the magic of the Dark World, so you can keep your heroic figure.'],
  ],
  sageCave: [['An item is hidden in this place: {place}. Go and get it.']],
  tileTreasure: [
    ['It is I, Sahasrahla. I can talk to you through telepathy when you touch these tiles.'],
    ['Here is a hint. Treasures are hidden in this palace. Look for all of them.'],
  ],
  tilePearl: [
    ['It is I, Sahasrahla the elder. Do you have this: {item}? If not, look for it.'],
    ['Whoever holds it keeps his form in the Dark World. Do not forget it.'],
  ],
  tileZelda: [['Can you hear me? It is me, Zelda. I know you are doing your best, but please hurry...']],
  aginahBook: [
    ['I am Aginah. I sense something in the Golden Land that the seven wise men sealed.'],
    ['It must be an omen of the Great Cataclysm foretold by the people of Hylian blood.'],
    ['The prophecy says that the Hero will stand in the desert with this: {book}.'],
    ['With it you can read the language of the Hylia. If you do not have it, look for it.'],
  ],
  aginahPendants: [
    ['You have collected the three Pendants.'],
    ['If you are the Hero, what sleeps in the forest will be yours.'],
  ],
  aginahTrials: [['Your trials have made you stronger. The blood of the Hero must be in your veins...']],
  pedestalAwaits: [['Now go to the Lost Woods. What rests in the pedestal awaits the true Hero.']],
  pedestalStone: [
    ['The Hero wins the symbols of virtue on Cataclysm\'s Eve.'],
    ['What sleeps in this stone he will then retrieve, keeping the Knights\' line true.'],
  ],
  lastPendant: [['This is the last of the three Pendants. Something awaits you in the Lost Woods.']],
  villageLegend: {
    ask: ['The Hylia hid many treasures in this land. One of them sleeps deep in the forest...'],
    prompt: ['Do you understand?'],
    yes: 'Yes',
    no: 'Not at all',
  },
  oldManPearl: [
    ['The wizard has deceived the King. Now he wants to open the way to the Dark World.'],
    ['To complete your quest you need this: {item}. If you do not have it, look for it.'],
    ['All I can do for you now is to comfort your weariness... Come back here any time.'],
  ],
  bullyPearl: [
    ['What do you want? Do you have something to say to me, silly rabbit?'],
    ['I came here to get the Power Of Gold, but now I\'m a freak and I can\'t go back.'],
    ['If only I had this: {item}. It would give me back my shape. So back off. Shoo shoo.'],
  ],
  stumpyFlute: {
    ask: ['I turned into this shape here. In the other world I played the flute. I lost it there...'],
    prompt: ['Will you look for my flute?'],
    yes: 'Yes',
    no: 'No way',
  },
  neighbourZora: [
    ['Hi. Sorry about my yard, it\'s a little overgrown. I\'ll tell you an interesting story.'],
    ['There is a lake full of Zoras at the source of the river, but it is hard to find.'],
    ['Zora keeps a treasure there. Heh heh heh. I\'d love to see it.'],
  ],
  gossipSwamp: [
    ['Heh heh. Thank you. As a matter of fact, monster magic is making it rain in the swamp.'],
    ['The mark on the ground there shows which magic you need. Then the rain may stop.'],
  ],
  gossipSwampSecret: [
    ['Heh heh. Thank you. As a matter of fact, monster magic is making it rain in the swamp.'],
    ['There is a mark on the ground there, but it is worn away. You must find the right magic yourself.'],
  ],
  gossipSwampOpen: [['Heh heh. Thank you. The rain in the swamp has stopped. The ruins there stand open, they say.']],
  fortuneTower: [['Hocus pocus. The true Hero will find a treasure in the mountain tower.']],
};

export { ENGLISH_GUIDES };
