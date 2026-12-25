// Croatian sounds and spelling, for the Sounds tab. Croatian is written as it is said, one letter for one sound:
// letters with marks (č, ć, š, ž, đ), three letters made of two (lj, nj, dž), and r, which can be a vowel.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Croatian voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "vowels", title: "Sounds 1 · Five clear vowels",
        items: [
          S("a", "vowel", "a", "hvala", "a", "A is open, as in father, but short. Croatian has five vowels, and each always sounds the same", ex("Hvala!", "Thank you!")),
          S("e", "vowel", "e", "pet", "e", "E is the e of bed, also at the end of a word, where it is never silent", ex("Molim te.", "Please.")),
          S("i", "vowel", "i", "ime", "ee", "I is ee, as in machine", ex("Vidimo se!", "See you!")),
          S("o", "vowel", "o", "more", "o", "O is the o of more, short, and it never glides away to oo", ex("Dobro.", "OK; good.")),
          S("u", "vowel", "u", "juha", "oo", "U is oo, as in rule", ex("U redu je.", "It's fine.")),
        ],
      },
      {
        key: "hats", title: "Sounds 2 · Letters with marks",
        items: [
          S("ch", "cons", "č", "čaj", "ch", "Č is ch, as in chair, a hard one", ex("Čaj, molim.", "Tea, please.")),
          S("tj", "cons", "ć", "noć", "ch", "Ć is a softer ch, made further forward, like the t and y in don't you. Many Croats say the two alike, so don't worry", ex("Laku noć!", "Good night!")),
          S("sh", "cons", "š", "šest", "sh", "Š is sh, as in ship", ex("Još malo.", "A little more.")),
          S("zh", "cons", "ž", "žena", "zh", "Ž is the s of measure", ex("Može!", "OK!")),
          S("dj", "cons", "đ", "đak", "j", "Đ is a soft j, like the d and y in did you", ex("Doviđenja!", "Goodbye!")),
          S("dzh", "cons", "dž", "džem", "j", "D and ž together are one letter, a hard j, as in jam. It lives in words from Turkish and English", ex("Džem, molim.", "Jam, please.")),
        ],
      },
      {
        key: "cons", title: "Sounds 3 · Consonants that surprise",
        items: [
          S("c", "cons", "c", "cesta", "ts", "C is ts, as in cats, in every place", ex("Gdje je centar?", "Where is the centre?")),
          S("j", "cons", "j", "jaje", "y", "J is y, as in yes", ex("Ja sam dobro.", "I'm fine.")),
          S("h", "cons", "h", "hrana", "h", "H is always said, a little rough in the throat", ex("Dobro, hvala.", "Fine, thank you.")),
          S("lj", "cons", "lj", "ljeto", "ly", "L and j together are one letter: the lli of million", ex("Volim ljeto.", "I love summer.")),
          S("nj", "cons", "nj", "konj", "ny", "N and j together are one letter: the ny of canyon", ex("Još jedna knjiga.", "One more book.")),
          S("r", "cons", "r", "more", "r", "R is a tap of the tongue, as in Spanish or Italian. It is always said", ex("Sutra.", "Tomorrow.")),
        ],
      },
      {
        key: "special", title: "Sounds 4 · What makes Croatian Croatian",
        items: [
          S("rvowel", "spell", "r", "crkva", "r", "Between consonants, r stands in for a vowel. Crkva, a church; trg, a square; the island of Krk: just hum the r", ex("Na trgu.", "On the square."), ["r"]),
          S("ije", "spell", "ije, je", "mlijeko", "ye", "Ije is one long sound, close to ye. It is short in some forms and long in others: lijep, beautiful, but ljepota, beauty", ex("Bijelo vino.", "White wine."), ["ije"]),
          S("groups", "spell", "gd, hv, tk", "gdje", "gd", "Two or three consonants can start a word, and all of them are said: gdje, where, is gdyeh, and tko, who, is tko", ex("Tko je to?", "Who is that?"), ["Tk"]),
          S("as-written", "spell", "a = a", "telefon", "a = a", "Croatian is written as it is said. The rule in school is one sound, one letter: write as you speak. Foreign words obey too: menadžer, vikend, imidž", ex("Za vikend.", "At the weekend."), ["k"]),
          S("stress", "spell", "1-2-3", "kolodvor", "1-2-3", "The strong syllable is never the last one. In a word of two syllables it is the first. Longer words have to be learned: the guide shows it in capitals", ex("Ne razumijem.", "I don't understand."), ["u"]),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
