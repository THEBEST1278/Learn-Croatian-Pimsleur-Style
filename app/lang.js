// The language this app teaches: Croatian. Everything the engine (app.js) needs to know about it is here.
//
// The pronunciation guide is made here from the spelling: Croatian is written as it is said, one letter for
// one sound. The strong syllable is in capitals: oprostite o-pro-STEE-teh, dobar dan DO-bar dan.
//   a a, e e (eh at the end), i ee, o o, u oo; r between consonants is a syllable, er;
//   c is ts, č and ć ch, š sh, ž zh, đ and dž j, lj ly, nj ny, j y; ije is ye.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();
  // Words said other than their letters suggest (short foreign words and names).
  const SAID = { wifi: 'VY-fy', sim: 'seem', wc: 'VEH-tseh', viertel: 'FEER-tl' };
  // The strong syllable. In a word of two syllables it is the first. For longer words there is no rule, only
  // that it is never the last, so they are listed here with the strong vowel as a capital.
  const STRESS = {};
  for (const w of "dovIđenja oprOstite oprOsti razUmijem govOrite govOrim englEski hrvAtski hrvAtskom spOrije nAravno jedAnaest dvAnaest trInaest petnAest četIri dvAdeset trIdeset četrdEset pedEset dvjEsto tIsuću kolIko gOdina gOdine Imate telefOna jEftino plAtiti kArticom gOtovina dObiti vrEćica bankOmat promijEniti dOlare vremEna zAjedno odAkle Idete jElovnik preporUčujete šEćera mlijEkom žIvjeli ćevApi vegetarijAnac vegetarIjanka pIletina pIletinu slAdoled alErgičan alErgična orAhe kIlogram rAjčica trEšanja mOžete pokAzati prObati otvOreno zatvOreno zatvOrena prevIše autObusni kolOdvor dalEko pokAžite izgUbio izgUbila autObus autObusom autObusa stAnica adrEsu stAnite pOlazi sIlazim slObodno slObodan slObodna slObodnu izvOlite pUtovnica pUtovnicu putOvati stIgao turIstkinja pOslovno Ostajem Ostajete kArticu odsjEsti hotElu hotEla rezervAciju dOručak Uključen lOzinka otIći AmErika AmErike AmerikAnac AmerIkanka lOndonu učItelj učitEljica studEntica hrvAtica bAvite žIvite Oženjen Udana Obitelj Obitelji stAriji prIjatelj prijatEljica rOditelji kUhati fIlmove hrvAtske hrvAtska čItati idEja nOgomet plIvati odmOriti rAditi prekosUtra ponEdjeljak Utorak srijEda četvRtak sUbota sUbotu nEdjelja nEdjelju nEdjeljom sljEdeći sljEdeće ujUtro navEčer mInuta poslijepOdne trenUtak kAsnije kIšobran dOlazi dOlazim olUja pAdati Umoran Umorna dOsadno zAbrinut zAbrinuta dogOdilo nedOstaješ nedOstaje nedOstajete lijEčnika lijEčnik lijEčnica ljEkarna temperatUru prEhlađen prEhlađena Upomoć zOvite osjEćate ozdrAvi razgovArati mArijom marIja marIje nazOvi glAsnije pOruku bAterija tRžnica tRžnici Ulaznice Ulaznicu Ulaznica fotografIrati bOlnica bOlnici rijEka dUbrovačke zIdine blagOslovio vjErujem vjEruješ bIblija bIbliju Imendan Ozbiljno Odlično Odličan nemogUće čestItam kUhinji Osjećaj probUdi pOmoći Ugasi mObitel polIcija polIciju sIgnala pUstite novčAnik pOžuri mIslite svIdjelo svIdio rAdije Istina sIguran sIgurna sIgurno rAdite sAstanak šEfica pOčinjem završAvam računAlo računAti prekrAsno crvEno crvEnu zelEno zelEnu zelEna zelEnim vIdio vIdjela vIdjeti rAdio rAdila glEdao glEdala zabOravio zabOravila hrvAtskoj hrvAtsku spAvao spAvala plAnovi obećAvam obećAvaš hOćemo dijEte ovOga nAjbolje jeftInije jeftIniji nAjdraži drugAčije prevElik prevEliko vElika Imao Imala Uvijek nAjprije pOslije odjEdnom Upoznao Upoznala Ispričaj žIvota zAstava domOvina domOvino planIna gospOdin lIvada lIvadama jAbuka krumpIra Imamo Idite Uzmite odmOrite odmOri smIjete brInite napIšite vOlite Izgleda mIrniji pOčela kOnobu trgovIna kolOdvora trAmvaja pOšalji mOlimo cijEloj pomOzite pAdala spAvaju djEdovino jUnačka jEdina nebEski djEvice vesElimo mlAdoga pApuče kompjUter brAniti dubrOvnik dubrOvniku zAgrebu lijEpo prijAteljem polIca kArtica kUćica kAvica nAjjeftiniji nAjbolji".split(' ')) STRESS[lower(w)] = w;

  const VOW = { a: 'a', e: 'e', i: 'ee', o: 'o', u: 'oo', ie: 'ye', 'ö': 'er' };
  const CONS = { c: 'ts', 'č': 'ch', 'ć': 'ch', 'š': 'sh', 'ž': 'zh', 'đ': 'j', 'dž': 'j', lj: 'ly', nj: 'ny', j: 'y', w: 'v', q: 'k', x: 'ks', 'ş': 'sh' };
  const isV = c => c in VOW;

  // The sounds of a word: lj, nj and dž are one letter each, and ije is one long sound (mlijeko: MLYE-ko).
  function tokens(w) {
    const t = [];
    for (let i = 0; i < w.length;) {
      const two = w.slice(i, i + 2);
      if (w.slice(i, i + 3) === 'ije' && i && i + 3 < w.length && !SPLIT.has(w)) { t.push('ie'); i += 3; continue; }
      if (['lj', 'nj', 'dž'].includes(two) && !(two === 'nj' && /^(in|kon)j[eu]kc/.test(w))) { t.push(two); i += 2; continue; }
      t.push(w[i]); i++;
    }
    return t;
  }
  // Words where i and je are two syllables: pri-je, vi-jest.
  const SPLIT = new Set(['prije', 'nije', 'vijest', 'dvije', 'smije', 'smijem', 'smijemo', 'smijete', 'razumije', 'razumijem', 'biblije', 'marije', 'viješ', 'policije', 'najprije', 'pije', 'pijem']);
  // A syllable is made by a vowel, or by an r between consonants: cr-kva.
  const nucleus = (t, i) => isV(t[i]) || (t[i] === 'r' && (i === 0 || !isV(t[i - 1])) && (i === t.length - 1 || !isV(t[i + 1])) && t.length > 1);
  function split(w) {
    const t = tokens(w), at = t.map((x, i) => (nucleus(t, i) ? i : -1)).filter(i => i >= 0);
    if (at.length < 2) return { g: [t], at };
    const cut = at.slice(1).map((v, k) => {
      let c = v - 1 > at[k] ? v - 1 : v;
      if (c === v - 1 && c - 1 > at[k] && ['r', 'l', 'j', 'v', 'lj', 'nj'].includes(t[c]) && /^([bpdtkgcfszšžčćh])$/.test(t[c - 1])) c--;   // do-bro, sve-tlo
      if (c - 1 > at[k] && ['s', 'š'].includes(t[c - 1]) && /^[ptk]$/.test(t[c]) && c >= v - 2) c--;                                       // go-spo-din, se-stra
      return c;
    });
    return { g: [0, ...cut].map((c, i) => t.slice(c, cut[i])), at };
  }
  function spell(t) {
    let r = '';
    t.forEach((x, i) => {
      if (isV(x)) r += t[i + 1] === 'j' && x === 'a' ? 'igh' : t[i + 1] === 'j' && x === 'e' ? 'ay' : t[i + 1] === 'j' && x === 'o' ? 'oy' : x === 'e' && i === t.length - 1 ? 'eh' : x === 'ie' && i === t.length - 1 ? 'yeh' : VOW[x];
      else if (x === 'j' && ['a', 'e', 'o', 'i'].includes(t[i - 1])) r += '';
      else if (x === 'r' && !isV(t[i - 1]) && !isV(t[i + 1]) && t[i + 1] !== 'ie') r += 'er';
      else if (x === 'lj' && !isV(t[i + 1])) r += 'l\u02b8';
      else if (x === 'nj' && !isV(t[i + 1])) r += 'n\u02b8';
      else if (x === 'j' && t[i + 1] === 'ie') r += '';
      else r += CONS[x] || x;
    });
    return r;
  }
  function word(wd) {
    if (!/\p{L}/u.test(wd)) return wd;
    return wd.split('-').filter(Boolean).map(p => {
      const w = lower(p);
      if (SAID[w]) return SAID[w];
      if (/^[A-ZČŠŽĆĐ]$/.test(p) && !'AIOU'.includes(p)) return p;
      const { g } = split(w), n = g.length;
      let k = 0;
      if (n > 2 && STRESS[w]) {
        const at = [...STRESS[w]].findIndex(c => c !== lower(c));
        let seen = 0; k = -1;
        g.forEach((x, i) => { const len = x.reduce((m, c) => m + (c === 'ie' ? 3 : c.length), 0); if (k < 0 && at < seen + len) k = i; seen += len; });
      }
      return g.map(spell).map((x, i) => (n > 1 && i === k ? upper(x) : x)).join('-');
    }).join('-');
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/hr.py reads this list too.
  const NAMES = ['luka', 'ivana', 'marko', 'petra', 'petre', 'petrom', 'marija', 'mariju', 'marijom', 'horvat', 'zagreb', 'zagreba', 'zagrebu', 'split', 'splita', 'splitu', 'splitom', 'zadar', 'zadra', 'zadru', 'hvar', 'dubrovnik', 'dubrovniku', 'dubrovnika', 'rijeka', 'hrvatska', 'hrvatske', 'hrvatsku', 'hrvatskoj', 'hrvatica', 'london', 'londonu', 'amerika', 'amerike', 'amerikanac', 'amerikanka', 'bog', 'boga', 'bogu', 'biblija', 'bibliju', 'isus', 'krist', 'božić', 'uskrs', 'marjane', 'martin', 'marije', 'gospodin', 'krk', 'dolac', 'badnjak'];
  const LET = 'A-Za-zČĆĐŠŽčćđšžöÖşŞ';
  const WORD = new RegExp(`[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'hr',
    bcp47: 'hr-HR',
    name: 'Croatian',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Srecko and Gabrijela, until native
    // recordings replace them).
    speakers: { male: 'Luka', female: 'Ivana' },
    testPhrase: 'Dobar dan! Kako ste?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-croatian-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['lj', 'nj', 'dž']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Croatian sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, w => word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZČĆĐŠŽ]/.test(w) && !NAMES.includes(bare) && !/^[A-ZČĆĐŠŽ]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (text in the guide).
    syllables(w) { return word(w).split('-').map((s, i, a) => ({ ch: a.length === 1 ? w : '', text: lower(s), stressed: a.length < 2 || s !== lower(s) })); },
    word,

    // Croatian changes for who is speaking and who is spoken to: {bio|bila} sam, I was (a man, a woman);
    // jesi li {>gladan|gladna}, are you hungry (to a man, to a woman).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
