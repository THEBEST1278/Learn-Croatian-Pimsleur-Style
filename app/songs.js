// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Croatian), en (meaning), gloss: [English, Croatian] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "martin",
    title: "Bratec Martin",
    titleEn: "Little brother Martin",
    artist: "Traditional · a children’s round",
    source: yt("Bratec Martin dječja pjesma"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "You already know the tune: Frère Jacques. Here the boy is Martin, and the song is in the dialect of Zagreb and the north, where what is kaj and a clock is a vura. The easiest place to start.",
    sections: [
      { name: "Song", lines: [
        { th: "bratec Martin, bratec Martin", en: "little brother Martin, little brother Martin", gloss: [["little brother", "bratec"], ["Martin", "Martin"]] },
        { th: "kaj još spiš? kaj još spiš?", en: "are you still sleeping? are you still sleeping?", gloss: [["still", "još"], ["sleeping", "spiš"]] },
        { th: "već ti vura tuče", en: "already the clock is striking for you", gloss: [["already", "već"], ["the clock", "vura"], ["is striking", "tuče"], ["for you", "ti"]] },
        { th: "bim, bam, bom! bim, bam, bom!", en: "bim, bam, bom! bim, bam, bom!", gloss: [["bim", "bim"], ["bam", "bam"], ["bom", "bom"]] },
      ] },
    ],
    words: [
      { id: "song-still-sleep", en: "are you still sleeping?", th: "Još spavaš?" },
      { id: "song-already", en: "already", th: "Već." },
      { id: "song-clock", en: "a clock", th: "Sat." },
    ],
  },
  {
    id: "marjane",
    title: "Marjane, Marjane",
    titleEn: "Marjan, Marjan",
    artist: "Traditional · a song of Split",
    source: yt("Marjane Marjane klapa pjesma"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Marjan is the green hill above Split, and a sort of park, church and balcony for the whole city. The song asks why the flag isn’t flying on it. The word ča, what, is the mark of the coast.",
    sections: [
      { name: "Song", lines: [
        { th: "Marjane, Marjane", en: "Marjan, Marjan", gloss: [["Marjan", "Marjane"]] },
        { th: "ča barjak ne viješ?", en: "why don’t you wave the flag?", gloss: [["why", "ča"], ["don’t", "ne"], ["you wave", "viješ"], ["the flag", "barjak"]] },
        { th: "ča barjak ne viješ, ča barjak ne viješ?", en: "why don’t you wave the flag, why don’t you wave the flag?", gloss: [["why", "ča"], ["don’t", "ne"], ["you wave", "viješ"], ["the flag", "barjak"]] },
      ] },
    ],
    words: [
      { id: "song-flag", en: "a flag", th: "Zastava." },
      { id: "song-hill", en: "a hill", th: "Brdo." },
    ],
  },
  {
    id: "himna",
    title: "Lijepa naša domovino",
    titleEn: "Our beautiful homeland",
    artist: "Antun Mihanović, 1835 · Josip Runjanin",
    source: yt("Lijepa naša domovino himna"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The national anthem. It has no battle in it, only love for a country: its skies, its rivers, its fields and mountains. Croats call their country Lijepa naša, our beautiful, after its first two words.",
    sections: [
      { name: "First verse", lines: [
        { th: "lijepa naša domovino", en: "our beautiful homeland", gloss: [["our", "naša"], ["beautiful", "lijepa"], ["homeland", "domovino"]] },
        { th: "oj junačka zemljo mila", en: "o heroic, dear land", gloss: [["o", "oj"], ["heroic", "junačka"], ["dear", "mila"], ["land", "zemljo"]] },
        { th: "stare slave djedovino", en: "heritage of old glory", gloss: [["heritage", "djedovino"], ["old", "stare"], ["glory", "slave"]] },
        { th: "da bi vazda sretna bila!", en: "may you always be happy!", gloss: [["may you", "da bi"], ["always", "vazda"], ["be", "bila"], ["happy", "sretna"]] },
      ] },
      { name: "Second verse", lines: [
        { th: "mila, kano si nam slavna", en: "dear to us, as you are glorious", gloss: [["dear", "mila"], ["to us", "nam"], ["as", "kano"], ["you are", "si"], ["glorious", "slavna"]] },
        { th: "mila si nam ti jedina", en: "dear to us, you the only one", gloss: [["dear", "mila"], ["to us", "nam"], ["you", "ti"], ["the only one", "jedina"]] },
        { th: "mila, kuda si nam ravna", en: "dear, where you are level", gloss: [["dear", "mila"], ["where", "kuda"], ["you are", "si"], ["level", "ravna"]] },
        { th: "mila, kuda si planina!", en: "dear, where you are mountains!", gloss: [["dear", "mila"], ["where", "kuda"], ["you are", "si"], ["mountains", "planina"]] },
      ] },
    ],
    words: [
      { id: "song-homeland", en: "a homeland", th: "Domovina." },
      { id: "song-land", en: "a country; land", th: "Zemlja." },
      { id: "song-mountain", en: "a mountain", th: "Planina." },
      { id: "song-ours", en: "our", th: "Naša." },
    ],
  },
  {
    id: "koleda",
    title: "Narodi nam se",
    titleEn: "To us is born",
    artist: "Traditional · a Christmas carol",
    source: yt("Narodi nam se kralj nebeski božićna pjesma"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "One of the oldest carols still sung in Croatian churches, at midnight mass. The heavenly king is born, and the year is young.",
    sections: [
      { name: "First verse", lines: [
        { th: "narodi nam se kralj nebeski", en: "to us is born the heavenly king", gloss: [["to us", "nam"], ["is born", "narodi"], ["heavenly", "nebeski"], ["king", "kralj"]] },
        { th: "od Marije čiste djevice", en: "of Mary, the pure virgin", gloss: [["of", "od"], ["Mary", "Marije"], ["pure", "čiste"], ["virgin", "djevice"]] },
        { th: "na tom mladom ljetu veselimo se", en: "in this young year let us be merry", gloss: [["in", "na"], ["this", "tom"], ["young", "mladom"], ["year", "ljetu"], ["let us be merry", "veselimo se"]] },
        { th: "mladoga kralja mi molimo", en: "to the young king we pray", gloss: [["the young", "mladoga"], ["king", "kralja"], ["we", "mi"], ["pray", "molimo"]] },
      ] },
    ],
    words: [
      { id: "song-king", en: "a king", th: "Kralj." },
      { id: "song-young", en: "young", th: "Mlad." },
      { id: "song-heaven", en: "the sky; heaven", th: "Nebo." },
    ],
  },
  {
    id: "psalam",
    title: "Gospodin je moj pastir",
    titleEn: "Psalm 23",
    artist: "Psalm 23 · in plain Croatian, written for this course",
    source: '',
    video: '',
    about: "The Lord is my shepherd, in simple words of today. Read slowly, and let each phrase rest.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "Gospodin je moj pastir", en: "the Lord is my shepherd", gloss: [["the Lord", "Gospodin"], ["is", "je"], ["my", "moj"], ["shepherd", "pastir"]] },
        { th: "ništa mi ne nedostaje", en: "nothing is missing for me", gloss: [["nothing", "ništa"], ["is missing", "nedostaje"], ["for me", "mi"]] },
        { th: "na zelenim livadama daje mi odmor", en: "in green meadows he gives me rest", gloss: [["in", "na"], ["green", "zelenim"], ["meadows", "livadama"], ["he gives", "daje"], ["me", "mi"], ["rest", "odmor"]] },
        { th: "vodi me na tihu vodu", en: "he leads me to quiet water", gloss: [["he leads", "vodi"], ["me", "me"], ["to", "na"], ["quiet", "tihu"], ["water", "vodu"]] },
      ] },
    ],
    words: [
      { id: "song-lord", en: "the Lord", th: "Gospodin." },
      { id: "song-shepherd", en: "a shepherd", th: "Pastir." },
      { id: "song-meadow", en: "a green meadow", th: "Zelena livada." },
      { id: "song-nothing", en: "nothing", th: "Ništa." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
