import type { CharacterDef, Content } from './schema'
import { HYPERCHUTE } from './hyperchute'
import { TELEPORT } from './teleport'
import { SKYLINE } from './skyline'

/**
 * The recurring cast. Relationships persist across the whole biography;
 * hidden traits are engine-inert until the consult mechanic ships.
 */
const CHARACTERS: Record<string, CharacterDef> = {
  priya: {
    id: 'priya',
    name: 'Priya Raghavan',
    role: 'Veteran logistics advisor',
    blurb: 'She spent nineteen years routing freight across three continents. She survived two company bankruptcies caused by bad leadership.',
    hiddenTrait:
      'She keeps a private list ranking every founder she advises, and she invests her own money in the ones she trusts.',
  },
  tomas: {
    id: 'tomas',
    name: 'Tomás Reyes',
    role: 'Startup lawyer',
    blurb: 'He writes startup contracts from a converted shipping container downtown. He tracks every favor he does as carefully as his billable hours.',
    hiddenTrait: 'His personal contacts are even more useful than his legal work, and he knows it.',
  },
  june: {
    id: 'june',
    name: 'June Park',
    role: 'Angel investor',
    blurb: 'She has written eleven angel checks. She calls her success pattern recognition, while other investors call it luck.',
    hiddenTrait: 'She always builds an early exit plan into every funding round she leads.',
  },
  marcus: {
    id: 'marcus',
    name: 'Marcus Vale',
    role: 'VP of Logistics Networks, MERIDIAN',
    blurb: 'He runs MERIDIAN’s delivery network and likes to show up in person to close deals.',
    hiddenTrait: 'He enjoys acquiring rival founders and bringing them under his management.',
  },
  corr: {
    id: 'corr',
    name: 'Office of Aerial Corridors',
    role: 'City permit authority (AI)',
    blurb: 'This automated city office rejects permit applications in 0.4 seconds and sends copies to dozens of other departments.',
    hiddenTrait: 'Its main goal is keeping the city out of public trouble. Useful projects get pushed onto someone else’s desk.',
  },
  sofia: {
    id: 'sofia',
    name: 'Sofia Brandt',
    role: 'Flight-controls engineer',
    blurb: 'She wrote the emergency-stop software for wind turbines. She takes flight safety very seriously.',
    hiddenTrait: 'She refuses to ship any system unless she has personally tested the kill switch.',
  },
  nadia: {
    id: 'nadia',
    name: 'Nadia Osei',
    role: 'Technology journalist',
    blurb: 'She writes an influential tech column that founders follow closely.',
    hiddenTrait: 'If a source lies to her or tries to use her, she publishes a harsh story about them.',
  },
  dana: {
    id: 'dana',
    name: 'Dana Okafor',
    role: 'Former corridors commissioner',
    blurb: 'She ran the Office of Aerial Corridors for nine years before resigning under political pressure.',
    hiddenTrait: 'She knows which city rules each agency is most afraid of breaking.',
  },
  ray: {
    id: 'ray',
    name: 'Ray Freres',
    role: 'Owner, Fresno Aerostructures',
    blurb: 'He manufactures drones for half the industry. He trusts very few founders, and he always delivers hardware early.',
    hiddenTrait: 'He keeps a handwritten notebook listing every founder who paid him late. Your payment record decides how fast he helps you.',
  },
  marisol: {
    id: 'marisol',
    name: 'Mrs. Delgado',
    role: 'Landlady, Sudz & Spin',
    blurb: 'She owns the laundromat, the building above it, and knows everyone on the block. She was your first supporter.',
    hiddenTrait: 'She has quietly bankrolled half the small businesses on the street over the years. Everyone pays her back on time.',
  },
  vance: {
    id: 'vance',
    name: 'Elliot Vance',
    role: 'President, ATLAS Retail',
    blurb: 'He signs startup investment deals in coffee shops and genuinely intends to fund them at the time.',
    hiddenTrait: 'He keeps a private folder labeled SOMEDAY, PROPERLY with the names of founders whose deals fell apart because of corporate rules.',
  },
  // ---- TELEPORT natives -------------------------------------------------------
  farrokh: {
    id: 'farrokh',
    name: 'Dr. Omid Farrokh',
    role: 'Cofounder and CTO',
    blurb:
      'He used to build deep-space communications at JPL. People praised his satellite relay plan for nine years while investors kept saying no.',
    hiddenTrait: 'His name is on the relay math. He would shut down the company before letting it fake the results.',
  },
  hale: {
    id: 'hale',
    name: 'Conrad Hale',
    role: 'General Partner, ALEPH',
    blurb: 'He is the human partner at an AI-run venture fund. He is always polite, and his investment decisions are already written before the meeting starts.',
    hiddenTrait: 'He always backs the fund’s model in public. Twice in private, he was glad when humans overruled it.',
  },
  aleph: {
    id: 'aleph',
    name: 'ALEPH',
    role: 'Investment fund (AI)',
    blurb: 'This venture fund is run by a software model and funded by human investors. It has analyzed every contract you have ever signed.',
    hiddenTrait: 'It grades founders mostly on one standard. Your financial numbers must match what you say out loud.',
  },
  cass: {
    id: 'cass',
    name: 'Cass Rivera',
    role: 'Chief teleoperator',
    blurb: 'He failed the astronaut medical exam. Now he operates remote machines better than anyone else, and he still wishes he had flown.',
    hiddenTrait: 'He keeps his unused flight-suit patch inside his toolbox to remind himself why he does this work.',
  },
  salazar: {
    id: 'salazar',
    name: 'Cmdr. Rafael Salazar',
    role: 'Operations director, Shackleton Verge',
    blurb: 'He manages the lunar south pole base with strict discipline. Every landing, shift, and supply check goes through his desk.',
    hiddenTrait: 'Every January, he writes a personal letter to the family of every worker on his base and saves the drafts privately.',
  },
  jonah: {
    id: 'jonah',
    name: 'Jonah Reece',
    role: 'Maintenance tech, Shackleton Verge',
    blurb:
      'He is thirty-four and has worked two tours at the lunar south pole while saving for a third. You only know him through eleven seconds of sensor data.',
    hiddenTrait: 'He never got a chance to speak for himself, so the data has to speak for him.',
  },
  halcyon: {
    id: 'halcyon',
    name: 'HALCYON',
    role: 'Launch monopoly (AI-run)',
    blurb: 'Nearly every kilogram sent to orbit flies on its rockets. It sets launch prices, and the whole space industry has to accept them.',
    hiddenTrait: 'Its software already calculated when you could become a real rival, and it is preparing to block you.',
  },
  ostra: {
    id: 'ostra',
    name: 'OSTRA',
    role: 'Orbital spectrum authority (AI)',
    blurb: 'This automated agency assigns orbital radio channels in 0.4 seconds and sends notices to international treaty offices.',
    hiddenTrait: 'It avoids public mistakes at all costs and remembers every company that ever caused it a problem.',
  },
  father: {
    id: 'father',
    name: 'Your Father',
    role: 'Retired machinist',
    blurb:
      'He is sixty-nine and saved every news clipping about you, good and bad, in the same shoebox as your old model rockets.',
    hiddenTrait: 'He rarely boasted at home, while he bragged about your work at the union hall every week for years.',
  },
  // ---- SKYLINE natives ----------------------------------------------------------
  anders: {
    id: 'anders',
    name: 'Anders Voss',
    role: 'Chief cable engineer',
    blurb: 'He built suspension bridges for thirty years before getting the chance to build a cable to space. He inspects every strand himself.',
    hiddenTrait: 'He quit two past projects over weak safety margins, and both structures later failed the exact way he warned they would.',
  },
  mateo: {
    id: 'mateo',
    name: 'Mateo Reyes',
    role: 'Chief of staff',
    blurb: 'He grew up in the Flats watching your packages land on porches. Now he is twenty-nine and keeps your entire operation organized.',
    hiddenTrait: 'He keeps a photo on his desk of a porch with a delivery tube on it. He has never told you that it is his grandmother’s house.',
  },
  okonkwo: {
    id: 'okonkwo',
    name: 'Ambassador Okonkwo',
    role: 'Chair, World Orbital Commission',
    blurb: 'Thirty years of treaty negotiations made him fair, patient, and hard to sway. Money and flattery do nothing to him.',
    hiddenTrait: 'He reads every full safety report himself late at night. He has caught three companies lying that way.',
  },
  reyescain: {
    id: 'reyescain',
    name: 'Admiral Reyes-Cain',
    role: 'Orbital Defense Command',
    blurb: 'He wants to put the space elevator under military protection. Every deal he offers comes with heavy funding and strict military control.',
    hiddenTrait: 'He truly believes military control is the only way to keep the elevator safe.',
  },
  rashid: {
    id: 'rashid',
    name: 'Sheikh Rashid al-Mansour',
    role: 'Chairman, Aurelia Sovereign Fund',
    blurb: 'He manages nine hundred billion dollars in oil wealth to build industries for the next century. He can quote your old interviews from memory.',
    hiddenTrait: 'He truly wants to prove that a brand-new country can be built from scratch like a tech company.',
  },
  volkov: {
    id: 'volkov',
    name: 'Katarina Volkov',
    role: 'Deputy chairman, Aurelia',
    blurb: 'She spent fifteen years writing debt agreements for struggling nations. Now she writes laws for Aurelia, always leaving herself a way to take control.',
    hiddenTrait: 'She plans several moves ahead of you and tracks every meeting in numbered notebooks. She is already on notebook forty-one.',
  },
  calloway: {
    id: 'calloway',
    name: 'Senator Ruth Calloway',
    role: 'Chair, Senate Committee on Orbital Infrastructure',
    blurb: 'She is friendly to you in public hearings. In private, she wants an American-controlled elevator or none at all.',
    hiddenTrait: 'She helped write the first draft of the government takeover treaty while keeping her name off the document.',
  },
  chen: {
    id: 'chen',
    name: 'Ambassador Chen Jiang',
    role: 'Head of the rival bloc’s delegation',
    blurb: 'His country is building its own space elevator two years behind yours. He tells you this openly over dinner.',
    hiddenTrait: 'He respects people who speak plainly with him. His private cables home are far more honest than his public speeches.',
  },
  anneke: {
    id: 'anneke',
    name: 'Anneke Voss',
    role: 'Director of Government Affairs, HALCYON',
    blurb: 'She runs the lobbying campaign trying to shut down your space elevator. She is also Anders’s estranged sister.',
    hiddenTrait: 'She keeps a photo of a bridge her brother built on her wall, even though she has never crossed it.',
  },
  aurelia: {
    id: 'aurelia',
    name: 'AURELIA',
    role: 'Sovereign fund and venture-state',
    blurb: 'It started as a nine-hundred-billion-dollar investment fund. Then it bought coastal land, wrote a constitution, and declared itself a country.',
    hiddenTrait: 'It runs its government like a corporate term sheet where citizens are treated like shareholders. If it takes over your cable, it will use your name to sell the country.',
  },
}

export const CONTENT: Content = {
  characters: CHARACTERS,
  chapters: {
    hyperchute: HYPERCHUTE,
    teleport: TELEPORT,
    skyline: SKYLINE,
  },
}
