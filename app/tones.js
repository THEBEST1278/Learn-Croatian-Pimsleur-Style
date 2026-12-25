// Croatian's part of the engine's tone tools (from the Thai course), which stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Croatian builds its words, one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Croatian, pronunciation, meaning], ...] }   (pronunciation from app/lang.js)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'gender', title: 'Three kinds of things', note: 'Every thing is a he, a she or an it, and you can nearly always hear which: a she ends in a, an it in o or e, a he in a consonant. The describing word follows.',
      words: [W('novi grad', 'a new town'), W('nova knjiga', 'a new book'), W('novo auto', 'a new car'), W('veliki brat', 'a big brother'), W('velika obitelj', 'a big family'), W('veliko more', 'a big sea')] },
    { key: 'object', title: 'The thing you want', note: 'A word in a changes to u when it is what you want, see or have. Things that end in a consonant, and it words, stay as they are.',
      words: [W('kava', 'coffee'), W('kavu', '(I want) coffee'), W('voda', 'water'), W('vodu', '(I want) water'), W('čaj', 'tea'), W('čaj, molim', 'tea, please')] },
    { key: 'in', title: 'In', note: 'After u, in, the word changes its ending: mostly u, or i for a she.',
      words: [W('Zagreb', 'Zagreb'), W('u Zagrebu', 'in Zagreb'), W('Split', 'Split'), W('u Splitu', 'in Split'), W('Hrvatska', 'Croatia'), W('u Hrvatskoj', 'in Croatia'), W('soba', 'a room'), W('u sobi', 'in the room')] },
    { key: 'to', title: 'To', note: 'Going somewhere, the little word is the same, u, but the ending is that of the thing you want.',
      words: [W('u Zagreb', 'to Zagreb'), W('u Split', 'to Split'), W('u Hrvatsku', 'to Croatia'), W('u crkvu', 'to church'), W('na plažu', 'to the beach'), W('na more', 'to the sea')] },
    { key: 'with', title: 'With, and by', note: 'S is with. For a tool or a vehicle the ending is enough.',
      words: [W('s mlijekom', 'with milk'), W('s prijateljem', 'with a friend'), W('s Marijom', 'with Marija'), W('autobusom', 'by bus'), W('vlakom', 'by train'), W('karticom', 'by card')] },
    { key: 'verb', title: 'Who is doing it', note: 'The ending says who, so I and you are left out.',
      words: [W('radim', 'I work'), W('radiš', 'you work (to a friend)'), W('radi', 'he works, she works'), W('radimo', 'we work'), W('radite', 'you work (politely)'), W('rade', 'they work')] },
    { key: 'not', title: 'No and not', note: 'Put ne in front of the verb. With three small verbs it has grown together.',
      words: [W('znam', 'I know'), W('ne znam', 'I don’t know'), W('imam', 'I have'), W('nemam', 'I don’t have'), W('sam', 'I am'), W('nisam', 'I am not'), W('hoću', 'I want'), W('neću', 'I won’t')] },
    { key: 'ask', title: 'Asking', note: 'The little word li after the verb makes a question. Je li is: is it?',
      words: [W('imate', 'you have'), W('imate li?', 'do you have?'), W('mogu', 'I can'), W('mogu li?', 'can I?'), W('daleko je', 'it’s far'), W('je li daleko?', 'is it far?')] },
    { key: 'past', title: 'Yesterday, for him and for her', note: 'A man’s verb ends in o, a woman’s in la.',
      words: [W('bio sam', 'I was (a man)'), W('bila sam', 'I was (a woman)'), W('radio sam', 'I worked (a man)'), W('radila sam', 'I worked (a woman)'), W('išao', 'he went'), W('išla', 'she went')] },
    { key: 'future', title: 'Tomorrow', note: 'The verb and ću, I will. The two change places easily.',
      words: [W('doći ću', 'I will come'), W('neću doći', 'I won’t come'), W('ti ćeš doći', 'you will come'), W('učit ću', 'I will learn'), W('bit će dobro', 'it will be fine')] },
    { key: 'woman', title: 'A woman who', note: 'Add ica or ka.',
      words: [W('učitelj', 'a teacher'), W('učiteljica', 'a teacher (a woman)'), W('prijatelj', 'a friend'), W('prijateljica', 'a friend (a woman)'), W('Amerikanac', 'an American'), W('Amerikanka', 'an American (a woman)')] },
    { key: 'small', title: 'Little and dear', note: 'Croats make things small out of love, coffee first of all.',
      words: [W('kava', 'coffee'), W('kavica', 'a nice little coffee'), W('kuća', 'a house'), W('kućica', 'a little house'), W('brod', 'a ship'), W('brodić', 'a little boat')] },
    { key: 'more', title: 'More and most', note: 'Better, bigger, best: iji or i on the end, and naj on the front for the most.',
      words: [W('jeftin', 'cheap'), W('jeftiniji', 'cheaper'), W('najjeftiniji', 'cheapest'), W('dobar', 'good'), W('bolji', 'better'), W('najbolji', 'best')] },
    { key: 'polite', title: 'To a friend, or politely', note: 'With friends the verb ends in š, with everyone else in te.',
      words: [W('imaš', 'you have (to a friend)'), W('imate', 'you have (politely)'), W('ideš', 'you’re going (to a friend)'), W('idete', 'you’re going (politely)'), W('oprosti', 'sorry (to a friend)'), W('oprostite', 'sorry (politely)')] },
  ];
  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'sh-1', kind: 'sh', title: 'sok or šok', words: [W('sok', 'juice'), W('šok', 'a shock')] },
    { key: 'sh-2', kind: 'sh', title: 'sala or šala', words: [W('sala', 'a hall'), W('šala', 'a joke')] },
    { key: 'sh-3', kind: 'sh', title: 'kos or koš', words: [W('kos', 'a blackbird'), W('koš', 'a basket')] },
    { key: 'zh-1', kind: 'zh', title: 'koza or koža', words: [W('koza', 'a goat'), W('koža', 'skin')] },
    { key: 'zh-2', kind: 'zh', title: 'zar or žar', words: [W('zar', 'really?'), W('žar', 'embers')] },
    { key: 'ch-1', kind: 'ch', title: 'car or čar', words: [W('car', 'an emperor'), W('čar', 'a charm')] },
    { key: 'ch-2', kind: 'ch', title: 'kuca or kuća', words: [W('kuca', 'he knocks'), W('kuća', 'a house')] },
    { key: 'lj-1', kind: 'lj', title: 'bole or bolje', words: [W('bole', 'they hurt'), W('bolje', 'better')] },
    { key: 'lj-2', kind: 'lj', title: 'dale or dalje', words: [W('dale', 'they gave (women)'), W('dalje', 'further')] },
    { key: 'lj-3', kind: 'lj', title: 'mol or molj', words: [W('mol', 'a minor key'), W('molj', 'a moth')] },
    { key: 'nj-1', kind: 'nj', title: 'mane or manje', words: [W('mane', 'flaws'), W('manje', 'less')] },
    { key: 'nj-2', kind: 'nj', title: 'bana or banja', words: [W('bana', 'of the governor'), W('banja', 'a spa')] },
    { key: 'ije-1', kind: 'ije', title: 'svet or svijet', words: [W('svet', 'holy'), W('svijet', 'the world')] },
    { key: 'ije-2', kind: 'ije', title: 'tek or tijek', words: [W('tek', 'appetite'), W('tijek', 'a flow')] },
  ];
  const KINDS = { sh: 's or š', zh: 'z or ž', ch: 'c or č, ć', lj: 'l or lj', nj: 'n or nj', ije: 'e or ije' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
