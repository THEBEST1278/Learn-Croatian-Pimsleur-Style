// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Croatian, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "doviđenja": { en: "goodbye", parts: [["do", null, "until"], ["viđenje", null, "seeing"]], note: "Until we see each other." },
  "oprostite": { en: "excuse me, forgive me", parts: [["prost", null, "free, simple"], ["te", null, "(polite) you"]], note: "Set me free: forgive me." },
  "molim": { en: "please", parts: [["moliti", null, "to ask, to pray"]], note: "I ask, I pray." },
  "naravno": { en: "of course", parts: [["narav", null, "nature"]], note: "Naturally." },
  "dvanaest": { en: "twelve", parts: [["dva", null, "two"], ["na", null, "on"], ["deset", null, "ten"]], note: "Two on ten." },
  "dvadeset": { en: "twenty", parts: [["dva", null, "two"], ["deset", null, "ten"]], note: "Two tens." },
  "pedeset": { en: "fifty", parts: [["pet", null, "five"], ["deset", null, "ten"]] },
  "gotovina": { en: "cash", parts: [["gotov", null, "ready"]], note: "Ready money." },
  "novca": { en: "money", parts: [["nov", null, "new"]], note: "A novac was once a newly struck coin." },
  "bankomat": { en: "a cash machine", parts: [["banka", null, "a bank"], ["automat", null, "a machine"]] },
  "vrećica": { en: "a bag", parts: [["vreća", null, "a sack"], ["ica", null, "little"]] },
  "hvala": { en: "thank you; praise", parts: [["hvaliti", null, "to praise"]] },
  "jelovnik": { en: "a menu", parts: [["jelo", null, "a dish"], ["ik", null, "a thing for"]] },
  "šećera": { en: "sugar", parts: [["şeker", null, "sugar (Turkish)"]], note: "From the East, with the word: English sugar is a cousin." },
  "sladoled": { en: "ice cream", parts: [["sladak", null, "sweet"], ["led", null, "ice"]], note: "Sweet ice." },
  "povrće": { en: "vegetables", parts: [["vrt", null, "a garden"]], note: "What grows in the garden. The two words are old relatives." },
  "rajčica": { en: "a tomato", parts: [["raj", null, "paradise"]], note: "The apple of paradise." },
  "burek": { en: "a filled pastry", parts: [["börek", null, "a pastry (Turkish)"]] },
  "kolodvor": { en: "a station", parts: [["kolo", null, "a wheel"], ["dvor", null, "a yard"]], note: "A yard for wheels." },
  "putovnica": { en: "a passport", parts: [["put", null, "a road, a journey"], ["ica", null, "a thing for"]] },
  "izlaz": { en: "a way out", parts: [["iz", null, "out"], ["laz", null, "a going"]] },
  "ulaz": { en: "a way in", parts: [["u", null, "in"], ["laz", null, "a going"]] },
  "ulaznica": { en: "an entrance ticket", parts: [["ulaz", null, "an entrance"], ["ica", null, "a thing for"]] },
  "trajekt": { en: "a ferry", parts: [["traiectus", null, "a crossing (Latin)"]] },
  "ručnik": { en: "a towel", parts: [["ruka", null, "a hand"], ["ik", null, "a thing for"]] },
  "ručak": { en: "lunch", parts: [["ruka", null, "a hand"]] },
  "doručak": { en: "breakfast", parts: [["do", null, "before, up to"], ["ručak", null, "lunch"]], note: "What comes before lunch." },
  "rezervaciju": { en: "a reservation", parts: [["rezervacija", null, "a reservation"]] },
  "ponedjeljak": { en: "Monday", parts: [["po", null, "after"], ["nedjelja", null, "Sunday"]] },
  "nedjelja": { en: "Sunday", parts: [["ne", null, "not"], ["djelo", null, "work"]], note: "The day of no work." },
  "četvrtak": { en: "Thursday", parts: [["četvrti", null, "fourth"]] },
  "srijeda": { en: "Wednesday", parts: [["sredina", null, "the middle"]] },
  "petak": { en: "Friday", parts: [["peti", null, "fifth"]] },
  "poslijepodne": { en: "in the afternoon", parts: [["poslije", null, "after"], ["podne", null, "noon"]] },
  "prekosutra": { en: "the day after tomorrow", parts: [["preko", null, "over"], ["sutra", null, "tomorrow"]] },
  "kišobran": { en: "an umbrella", parts: [["kiša", null, "rain"], ["braniti", null, "to defend"]], note: "It defends you from the rain. A parachute, padobran, defends you from the fall." },
  "ljekarna": { en: "a pharmacy", parts: [["lijek", null, "a medicine"], ["arna", null, "a place for"]] },
  "liječnika": { en: "a doctor", parts: [["lijek", null, "a medicine"], ["ik", null, "(a person who)"]] },
  "bolnica": { en: "a hospital", parts: [["bol", null, "pain"], ["ica", null, "a place for"]] },
  "novčanik": { en: "a wallet", parts: [["novac", null, "money"], ["ik", null, "a thing for"]] },
  "nogomet": { en: "football", parts: [["noga", null, "a leg"], ["met", null, "a shot"]], note: "A word made in the 1890s, instead of the English one." },
  "računalo": { en: "a computer", parts: [["računati", null, "to count"], ["lo", null, "(a tool)"]], note: "The counting tool." },
  "prijatelj": { en: "a friend", parts: [["prijati", null, "to be good to someone"]], note: "The one who is good to you." },
  "tržnica": { en: "a market", parts: [["trg", null, "a square, trade"], ["ica", null, "a place for"]] },
  "božić": { en: "Christmas", parts: [["bog", null, "God"], ["ić", null, "little"]], note: "Little God." },
  "imendan": { en: "a name day", parts: [["ime", null, "a name"], ["dan", null, "a day"]] },
  "najbolje": { en: "best", parts: [["naj", null, "most"], ["bolje", null, "better"]] },
  "ljubav": { en: "love", parts: [["ljubiti", null, "to love, to kiss"]] },
  "sretan": { en: "happy, lucky", parts: [["sreća", null, "luck, happiness"]] },
  "muzej": { en: "a museum", parts: [["mouseion", null, "house of the Muses (Greek)"]] },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "put", en: "a road, a journey", words: [["put", null, "a road; a time"], ["putovnica", null, "a passport"], ["putovati", null, "to travel"], ["putnik", null, "a traveller"], ["preko puta", null, "opposite"]] },
  { root: "laz", en: "going", words: [["ulaz", null, "an entrance"], ["izlaz", null, "an exit"], ["ulaznica", null, "an entrance ticket"], ["dolazim", null, "I’m coming"], ["silazim", null, "I’m getting off"], ["polazi", null, "it leaves"]] },
  { root: "lijek", en: "a medicine", words: [["lijek", null, "a medicine"], ["liječnik", null, "a doctor"], ["liječnica", null, "a doctor (a woman)"], ["ljekarna", null, "a pharmacy"]] },
  { root: "bol", en: "pain", words: [["boli", null, "it hurts"], ["bolnica", null, "a hospital"], ["bolestan", null, "ill"]] },
  { root: "rad", en: "work", words: [["radim", null, "I work, I do"], ["radnik", null, "a worker"], ["radnja", null, "a shop"], ["radni dan", null, "a working day"]] },
  { root: "vid", en: "seeing", words: [["vidimo se", null, "see you"], ["doviđenja", null, "goodbye"], ["vidjeti", null, "to see"], ["vid", null, "eyesight"]] },
  { root: "pet", en: "five", words: [["pet", null, "five"], ["petak", null, "Friday, the fifth day"], ["petnaest", null, "fifteen"], ["pedeset", null, "fifty"], ["petsto", null, "five hundred"]] },
  { root: "-ica", en: "a woman who, a place for, little", words: [["učiteljica", null, "a teacher (a woman)"], ["prijateljica", null, "a friend (a woman)"], ["bolnica", null, "a hospital"], ["tržnica", null, "a market"], ["kavica", null, "a nice little coffee"]] },
  { root: "-ana", en: "a place for", words: [["kavana", null, "a café"], ["pivovara", null, "a brewery"], ["slastičarna", null, "a cake shop"], ["pekarnica", null, "a bakery"]] },
  { root: "English cousins", en: "the same old words", words: [["sestra", null, "a sister"], ["brat", null, "a brother"], ["kći", null, "a daughter"], ["sin", null, "a son"], ["tri", null, "three"], ["nos", null, "a nose"], ["mlijeko", null, "milk"], ["snijeg", null, "snow"], ["voda", null, "water"]] },
  { root: "words Croatia gave the world", en: "from Croatia", words: [["kravata", null, "a tie: from Hrvat, a Croat, whose soldiers wore scarves"], ["dalmatinac", null, "a Dalmatian dog"], ["penkala", null, "a pen, after the inventor Penkala of Zagreb"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
