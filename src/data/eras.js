// The nine eras. `from`/`to` are years (negative = BCE) used for sorting and the timeline.
export const ERAS = [
  {
    id: 'ancient', n: 1, name: 'Ancient World', from: -2500, to: 500, range: 'c. 2500 BCE – 500 CE', color: '#d9a441',
    line: 'Gods, heroes and the first great questions.',
    overview: 'Literature begins as something sung and remembered long before it is written down. Epics carry the memory of whole peoples, drama is born in Athens, and philosophers in Greece, India and China ask how a person should live. Almost every later form, from tragedy to the love poem, already exists here.',
    concerns: ['Gods and fate', 'Heroism', 'War', 'Love', 'Morality', 'Human nature'],
    events: [['c. 2100 BCE', 'The Epic of Gilgamesh takes shape in Mesopotamia'], ['c. 750 BCE', 'The Greek alphabet spreads and the Homeric epics are written down'], ['c. 500 BCE', 'Confucius, the Buddha and the first Greek dramatists live within a century of each other'], ['27 BCE', 'Augustus becomes the first Roman emperor'], ['476 CE', 'The Western Roman Empire falls']],
  },
  {
    id: 'medieval', n: 2, name: 'Medieval World', from: 500, to: 1400, range: '500 – 1400', color: '#6c8cff',
    line: 'Faith, courts and the journey of the soul.',
    overview: 'For nine centuries the great centres of writing are courts and places of worship. Persian and Arabic poetry reach their height, Tang and Song China produce their finest poets, a Japanese court lady writes what many call the first novel, and Dante walks through hell in the language of ordinary Florentines.',
    concerns: ['Spirituality', 'Divine love', 'Mortality', 'Honour', 'Courtly life', 'The soul'],
    events: [['622', 'The Hijra: the Islamic calendar begins'], ['618 – 907', 'The Tang dynasty, golden age of Chinese poetry'], ['c. 1010', 'The Tale of Genji and the Shahnameh are both completed'], ['1258', 'The Mongols sack Baghdad'], ['1347 – 1351', 'The Black Death kills a third of Europe']],
  },
  {
    id: 'renaissance', n: 3, name: 'Renaissance', from: 1400, to: 1660, range: '1400 – 1660', color: '#e2553d',
    line: 'The individual steps onto the stage.',
    overview: 'Printing makes books cheap, old Greek and Roman texts return, and writers turn their attention from heaven to the human being. The essay and the modern novel are invented, the theatre becomes a business, and in India the Bhakti poets sing of God in the language of the street.',
    concerns: ['Individualism', 'Humanism', 'Power', 'Ambition', 'Identity', 'Devotion'],
    events: [['c. 1450', 'Gutenberg prints with movable type'], ['1492', 'Columbus reaches the Americas'], ['1517', 'Luther begins the Reformation'], ['1526', 'Babur founds the Mughal Empire'], ['1599', 'The Globe Theatre opens in London']],
  },
  {
    id: 'enlightenment', n: 4, name: 'Enlightenment', from: 1660, to: 1780, range: '1660 – 1780', color: '#4fc3c7',
    line: 'Reason, wit and the right to doubt.',
    overview: 'Writers put kings, churches and customs on trial and judge them by reason. Satire becomes a weapon, the novel becomes respectable, and the encyclopedia tries to gather all knowledge in one place. Far from Paris, haiku is perfected in Japan and the ghazal comes of age in Delhi.',
    concerns: ['Reason', 'Freedom', 'Society', 'Satire', 'Religion', 'Human rights'],
    events: [['1687', 'Newton publishes the Principia'], ['1751', 'The first volume of the Encyclopédie appears'], ['1755', 'The Lisbon earthquake shakes European optimism'], ['1757', 'The Battle of Plassey opens Bengal to British rule'], ['1776', 'The American Declaration of Independence']],
  },
  {
    id: 'romanticism', n: 5, name: 'Romanticism', from: 1780, to: 1850, range: '1780 – 1850', color: '#d46ba3',
    line: 'Feeling, nature and the rebel heart.',
    overview: 'After the age of reason comes the age of feeling. Poets look to mountains, storms, childhood and dreams, and make the solitary individual their hero. Revolution in France and the first factories in England give the period its hopes and its fears. National literatures in Russia, Germany and Italy find their modern voice.',
    concerns: ['Passion', 'Imagination', 'Rebellion', 'Nature', 'Loneliness', 'The sublime'],
    events: [['1789', 'The French Revolution'], ['1804', 'Napoleon crowns himself emperor'], ['1815', 'The Battle of Waterloo'], ['1830', 'The first passenger railway opens in England'], ['1848', 'Revolutions sweep across Europe']],
  },
  {
    id: 'realism', n: 6, name: 'Realism', from: 1830, to: 1900, range: '1830 – 1900', color: '#8fa869',
    line: 'The great century of the novel.',
    overview: 'Writers turn from dreams to the world as it is: cities, money, marriage, poverty and crime. The novel becomes the central art form, published in instalments and read by millions. In Russia it grows into something close to philosophy. By the end of the century, poets and thinkers are already pulling the old certainties apart.',
    concerns: ['Class', 'Poverty', 'Morality', 'Psychology', 'Faith', 'Social injustice'],
    events: [['1848', 'Marx and Engels publish The Communist Manifesto'], ['1857', 'The Indian Rebellion against British rule'], ['1859', 'Darwin publishes On the Origin of Species'], ['1861', 'Serfdom is abolished in Russia; the American Civil War begins'], ['1868', 'The Meiji Restoration opens Japan to the world']],
  },
  {
    id: 'modernism', n: 7, name: 'Modernism', from: 1900, to: 1945, range: '1900 – 1945', color: '#9fb3c8',
    line: 'The old forms break. Make it new.',
    overview: 'Two world wars, Freud, Einstein and the modern city shatter the confident storytelling of the nineteenth century. Writers go inside the mind, break up time and sentence, and ask whether language can still be trusted. Across Asia and the Arab world, modern literatures are born out of the struggle with colonial rule.',
    concerns: ['Alienation', 'Consciousness', 'Identity', 'Fragmentation', 'Exile', 'War'],
    events: [['1900', 'Freud publishes The Interpretation of Dreams'], ['1914 – 1918', 'The First World War'], ['1917', 'The Russian Revolution'], ['1929', 'The Wall Street crash and the Great Depression'], ['1939 – 1945', 'The Second World War']],
  },
  {
    id: 'postwar', n: 8, name: 'Post-War', from: 1945, to: 1980, range: '1945 – 1980', color: '#e08a3c',
    line: 'After the catastrophe: absurdity, freedom, new nations.',
    overview: 'Writers face a world that has seen the camps and the bomb. In Europe the answer is existentialism and the theatre of the absurd. In Latin America it is a boom of novels where the marvellous is ordinary. As empires fall, writers from India, Africa and the Arab world tell their own stories in their own way.',
    concerns: ['Absurdity', 'Freedom', 'Power', 'Memory', 'Decolonisation', 'Totalitarianism'],
    events: [['1945', 'Hiroshima and the end of the Second World War'], ['1947', 'Independence and Partition of India'], ['1949', 'The People’s Republic of China is founded'], ['1961', 'The Berlin Wall goes up'], ['1968', 'Student uprisings from Paris to Prague to Mexico City']],
  },
  {
    id: 'contemporary', n: 9, name: 'Contemporary', from: 1980, to: 2030, range: '1980 – present', color: '#a58bff',
    line: 'Many centres, many voices, one connected world.',
    overview: 'There is no longer a single literary capital. Novels cross borders in translation within months, and writers who grew up between cultures become central figures. Memory, migration and identity are the great subjects, and the line between fiction, memoir and history grows thin.',
    concerns: ['Memory', 'Migration', 'Identity', 'Globalisation', 'History', 'The self'],
    events: [['1989', 'The Berlin Wall falls'], ['1991', 'The Soviet Union dissolves; the World Wide Web goes public'], ['2001', 'The September 11 attacks'], ['2007', 'The first modern smartphones and e-readers appear'], ['2020', 'The COVID-19 pandemic']],
  },
];

export const ERA = Object.fromEntries(ERAS.map((e) => [e.id, e]));

// A small repeating motif for each era, used as a faint background texture.
const MOTIFS = {
  ancient: [40, 40, '<path d="M0 30H30V10H10V20H20" />'],
  medieval: [40, 40, '<path d="M20 2L38 20L20 38L2 20Z" /><circle cx="20" cy="20" r="6" />'],
  renaissance: [60, 60, '<circle cx="30" cy="30" r="27" /><circle cx="30" cy="30" r="13" /><path d="M30 3V57M3 30H57" />'],
  enlightenment: [28, 28, '<path d="M0 .5H28M.5 0V28" /><path d="M11 14H17M14 11V17" />'],
  romanticism: [60, 22, '<path d="M0 11Q15 0 30 11T60 11" />'],
  realism: [44, 22, '<path d="M0 .5H44M0 11.5H44M11 0V11M33 11V22" />'],
  modernism: [44, 44, '<path d="M0 44L44 0M0 22L22 0M22 44L44 22" /><rect x="27" y="5" width="9" height="9" />'],
  postwar: [16, 16, '<circle cx="8" cy="8" r="1.4" fill="COLOR" stroke="none" />'],
  contemporary: [36, 36, '<rect x="3" y="4" width="4" height="4" fill="COLOR" stroke="none" /><rect x="21" y="9" width="4" height="4" /><rect x="11" y="23" width="4" height="4" /><rect x="28" y="27" width="4" height="4" fill="COLOR" stroke="none" />'],
};

export function motif(eraId, color) {
  const [w, h, body] = MOTIFS[eraId] || MOTIFS.ancient;
  const c = color || ERA[eraId]?.color || '#888888';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke="${c}" stroke-width="1">${body.replaceAll('COLOR', c)}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
