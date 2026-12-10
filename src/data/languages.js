// The sixteen language traditions. `code` is the HTML language tag, `dir` the writing direction.
export const LANGUAGES = [
  {
    id: 'greek', name: 'Greek', native: 'Ελληνικά', code: 'el', dir: 'ltr', glyph: 'Ω', script: 'Greek alphabet', where: 'Greece, Asia Minor, Alexandria',
    overview: 'European literature starts here. In a few centuries Greek writers invented epic, lyric, tragedy, comedy, history and philosophy, and gave each of them a model that is still imitated. The tradition did not end with antiquity: modern Greek poets write with three thousand years of ghosts in the room.',
  },
  {
    id: 'latin', name: 'Latin', native: 'Latina', code: 'la', dir: 'ltr', glyph: 'Æ', script: 'Latin alphabet', where: 'Rome and its empire',
    overview: 'Rome learned literature from Greece and then made it its own: public, polished and political. Latin gave Europe its great epic of empire, its love elegy, its satire and its Stoic letters, and for a thousand years after Rome fell it remained the shared language of every educated European.',
  },
  {
    id: 'sanskrit', name: 'Sanskrit', native: 'संस्कृतम्', code: 'sa', dir: 'ltr', glyph: 'अ', script: 'Devanagari', where: 'The Indian subcontinent',
    overview: 'The classical language of India holds two of the longest epics ever composed, a rich court theatre and poetry of extraordinary refinement. Its stories travelled across Asia by trade and by faith, and its epics are still alive in every Indian language, on stage, on screen and in daily speech.',
  },
  {
    id: 'chinese', name: 'Chinese', native: '中文', code: 'zh', dir: 'ltr', glyph: '文', script: 'Chinese characters', where: 'China, Taiwan, Hong Kong and the diaspora',
    overview: 'The longest unbroken literary tradition in the world. Philosophy and poetry came first and were prized above everything for two thousand years; the great novels arrived later, in the everyday spoken language. In the twentieth century writers remade the language itself to speak about a country in upheaval.',
  },
  {
    id: 'arabic', name: 'Arabic', native: 'العربية', code: 'ar', dir: 'rtl', glyph: 'ع', script: 'Arabic script', where: 'Arabia, Iraq, Syria, Egypt, North Africa, al-Andalus',
    overview: 'Arabic literature begins with desert odes recited from memory and prized like treasure. Poetry stayed at its heart through the brilliant centuries of Baghdad and Córdoba. In the modern age the novel arrived, and Cairo and Beirut became the workshops of a new prose and a new, freer verse.',
  },
  {
    id: 'persian', name: 'Persian', native: 'فارسی', code: 'fa', dir: 'rtl', glyph: 'ف', script: 'Perso-Arabic script', where: 'Iran, Central Asia, Afghanistan, Mughal India',
    overview: 'For a thousand years Persian was the language of poetry from Istanbul to Bengal. Its epic preserved the memory of ancient Iran, and its mystics turned the love poem into a way of speaking about God. Wine, roses and nightingales fill these poems, and they almost never mean only what they say.',
  },
  {
    id: 'italian', name: 'Italian', native: 'Italiano', code: 'it', dir: 'ltr', glyph: 'ò', script: 'Latin alphabet', where: 'Italy',
    overview: 'Three writers from Tuscany, in one century, created a literary language and gave Europe the models for its epic poem, its love lyric and its short story. Italian writing has kept that mix of high art and sharp realism ever since, from Renaissance statecraft to the modern experimental novel.',
  },
  {
    id: 'spanish', name: 'Spanish', native: 'Español', code: 'es', dir: 'ltr', glyph: 'ñ', script: 'Latin alphabet', where: 'Spain and Latin America',
    overview: 'Spain’s Golden Age produced the first modern novel and a theatre to rival Shakespeare’s. Three centuries later the energy crossed the ocean. Latin American poets and novelists reinvented the language, and their mix of history, myth and dream became the most influential fiction of the late twentieth century.',
  },
  {
    id: 'portuguese', name: 'Portuguese', native: 'Português', code: 'pt', dir: 'ltr', glyph: 'ã', script: 'Latin alphabet', where: 'Portugal, Brazil, Mozambique, Angola',
    overview: 'A literature shaped by the sea and by distance. It begins with an epic of ocean voyages and returns again and again to longing, the feeling the Portuguese call saudade. Brazil added irony, invention and the voices of a vast country, and Africa has added a third chapter.',
  },
  {
    id: 'french', name: 'French', native: 'Français', code: 'fr', dir: 'ltr', glyph: 'ç', script: 'Latin alphabet', where: 'France, Belgium, Switzerland, the Francophone world',
    overview: 'No literature has argued with itself more. French writers have been moralists, wits, revolutionaries and philosophers, and Paris was for centuries the capital that every other literature measured itself against. Clarity is the national ideal; overturning the previous generation is the national sport.',
  },
  {
    id: 'english', name: 'English', native: 'English', code: 'en', dir: 'ltr', glyph: 'þ', script: 'Latin alphabet', where: 'Britain, Ireland, North America, India, Africa, the Caribbean',
    overview: 'English literature has Shakespeare at its centre and the novel as its great invention for export. Since the nineteenth century it has stopped being the property of one island. American, Irish, Indian, African and Caribbean writers have taken the language and bent it to tell their own histories.',
  },
  {
    id: 'german', name: 'German', native: 'Deutsch', code: 'de', dir: 'ltr', glyph: 'ß', script: 'Latin alphabet', where: 'Germany, Austria, Switzerland, Prague',
    overview: 'In German, literature and philosophy have always shared a desk. The tradition runs from the age of Goethe, when poets tried to educate a whole nation, to the modern masters of alienation and guilt. After 1945 its writers took on the hardest question of all: how to write after the catastrophe.',
  },
  {
    id: 'russian', name: 'Russian', native: 'Русский', code: 'ru', dir: 'ltr', glyph: 'Ж', script: 'Cyrillic', where: 'Russia and the former Soviet lands',
    overview: 'Russian literature arrived late and then, in a single century, produced some of the greatest novels ever written. Under tsars and commissars alike, writers were expected to be the conscience of the nation, and many paid for it with prison, exile or silence. Few literatures take ideas, or suffering, more seriously.',
  },
  {
    id: 'japanese', name: 'Japanese', native: '日本語', code: 'ja', dir: 'ltr', glyph: 'あ', script: 'Kanji and kana', where: 'Japan',
    overview: 'A thousand years ago the women of the Heian court wrote diaries and tales of astonishing psychological delicacy. Japanese writing has kept that eye for the passing moment, in seventeen-syllable haiku and in modern novels alike, and has returned often to beauty, impermanence and the pull between tradition and the West.',
  },
  {
    id: 'hindi-urdu', name: 'Hindi-Urdu', native: 'हिन्दी · اردو', code: 'hi', dir: 'ltr', glyph: 'ह', script: 'Devanagari and Nastaliq', where: 'North India and Pakistan',
    overview: 'One spoken language, two scripts and two literary traditions that grew side by side. From the devotional songs of the Bhakti saints to the ghazals of Delhi and Lucknow, and from Premchand’s villages to the stories of Partition, this is the literature in which the heart of the subcontinent speaks.',
  },
  {
    id: 'bengali', name: 'Bengali', native: 'বাংলা', code: 'bn', dir: 'ltr', glyph: 'অ', script: 'Bengali script', where: 'Bengal: India and Bangladesh',
    overview: 'In nineteenth-century Calcutta, contact with Europe set off a renaissance that produced Asia’s first Nobel laureate and a literature of unusual range. The novel, the modern short story and a new kind of song all flowered here, and writing has stayed close to politics, protest and the life of the village.',
  },
];

export const LANGUAGE = Object.fromEntries(LANGUAGES.map((l) => [l.id, l]));
