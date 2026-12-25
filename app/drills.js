// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Croatian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["Zovem se Petra.", "My name is Petra."], ["Ja sam dobro, hvala.", "I'm fine, thank you."], ["Dobro jutro, kako ste?", "Good morning, how are you?"], ["Laku noć, vidimo se!", "Good night, see you!"]),
  S("getting-by", ["Oprostite, ne znam.", "Excuse me, I don't know."], ["Govorite li malo engleski?", "Do you speak a little English?"], ["Još jednom, sporije, molim.", "Once more, more slowly, please."], ["Znam što to znači.", "I know what it means."]),
  S("numbers", ["Dvadeset pet.", "Twenty-five."], ["Trideset osam.", "Thirty-eight."], ["Imam pedeset godina.", "I'm fifty years old."], ["Tisuću dvjesto.", "One thousand two hundred."]),
  S("money", ["Koliko košta kava?", "How much is the coffee?"], ["To je jako skupo.", "It's very expensive."], ["Nemam karticu.", "I don't have a card."], ["Gdje je ovdje bankomat?", "Where is there a cash machine here?"]),
  S("want-have-can", ["Ne želim čaj.", "I don't want tea."], ["Nemam vremena za kavu.", "I don't have time for coffee."], ["Mogu li dobiti vodu?", "Can I have some water?"], ["Moraš li ići?", "Do you have to go?"]),
  S("question-words", ["Tko je tamo?", "Who is there?"], ["Kada ideš kući?", "When are you going home?"], ["Zašto ne znaš?", "Why don't you know?"], ["Odakle je Petra?", "Where is Petra from?"]),
  S("cafe", ["Dvije kave, molim.", "Two coffees, please."], ["Čaj s mlijekom i bez šećera.", "Tea with milk and without sugar."], ["Još jedno pivo.", "One more beer."], ["Stol za troje, molim.", "A table for three, please."]),
  S("food", ["Ne jedem ribu.", "I don't eat fish."], ["Volim juhu.", "I like soup."], ["Imate li povrće?", "Do you have vegetables?"], ["Kruh i sir, molim.", "Bread and cheese, please."]),
  S("market", ["Koliko košta ovaj?", "How much is this one?"], ["Imate li manji broj?", "Do you have a smaller size?"], ["Pola kile rajčica, molim.", "Half a kilo of tomatoes, please."], ["Trgovina je zatvorena.", "The shop is closed."]),
  S("directions", ["Banka je desno.", "The bank is on the right."], ["Je li hotel daleko?", "Is the hotel far?"], ["Idite ravno, a onda desno.", "Go straight on and then right."], ["Crkva je preko puta kolodvora.", "The church is opposite the station."]),
  S("transport", ["Kada ide autobus za Zagreb?", "When does the bus to Zagreb leave?"], ["Dvije karte, molim.", "Two tickets, please."], ["Tramvaj kasni.", "The tram is late."], ["Gdje je stanica tramvaja?", "Where is the tram stop?"]),
  S("airport", ["Gdje je moj kofer?", "Where is my suitcase?"], ["Ostajem jedan tjedan.", "I'm staying one week."], ["Ovdje sam s obitelji.", "I'm here with my family."], ["Trebam taksi.", "I need a taxi."]),
  S("hotel", ["Soba za dvije noći.", "A room for two nights."], ["Gdje je moj ključ?", "Where is my key?"], ["Lift ne radi.", "The lift isn't working."], ["U koliko sati je doručak?", "What time is breakfast?"]),
  S("about-you", ["Živim u Zagrebu.", "I live in Zagreb."], ["Moj muž je učitelj.", "My husband is a teacher."], ["Učiš li hrvatski?", "Are you learning Croatian?"], ["Moja sestra živi u Londonu.", "My sister lives in London."]),
  S("family", ["Moj brat ima dvoje djece.", "My brother has two children."], ["Ovo je moj djed.", "This is my grandpa."], ["Imaš li sestru?", "Do you have a sister?"], ["Moja mama je iz Splita.", "My mum is from Split."]),
  S("free-time", ["Znaš li kuhati?", "Can you cook?"], ["Za vikend igram nogomet.", "At the weekend I play football."], ["Volim plivati.", "I like swimming."], ["Idemo na plažu sutra!", "Let's go to the beach tomorrow!"]),
  S("days", ["Sutra je subota.", "Tomorrow is Saturday."], ["U ponedjeljak radim.", "On Monday I work."], ["Jučer je bila nedjelja.", "Yesterday was Sunday."], ["Vidimo se u petak navečer.", "See you on Friday evening."]),
  S("telling-time", ["Pet je sati.", "It's five o'clock."], ["Film je u osam.", "The film is at eight."], ["Dolazim za dvadeset minuta.", "I'm coming in twenty minutes."], ["Pola dva.", "Half past one."]),
  S("weather", ["Sutra će biti lijepo vrijeme.", "Tomorrow the weather will be nice."], ["Danas ne pada snijeg.", "It isn't snowing today."], ["Zimi je ovdje hladno.", "In winter it's cold here."], ["Gdje mi je kišobran?", "Where is my umbrella?"]),
  S("feelings", ["Zašto si {>tužan|tužna}?", "Why are you sad?"], ["Danas sam jako {umoran|umorna}.", "I'm very tired today."], ["Je li te strah?", "Are you scared?"], ["Nedostajete mi.", "I miss you."]),
  S("health", ["Boli li te glava?", "Does your head hurt?"], ["Boli me ruka.", "My hand hurts."], ["Trebam lijek.", "I need medicine."], ["Danas mi je bolje.", "I'm better today."]),
  S("phone", ["Nazovi me sutra.", "Call me tomorrow."], ["Pošalji mi poruku.", "Send me a message."], ["Gdje je moj mobitel?", "Where is my phone?"], ["Marija nije kod kuće.", "Marija is not at home."]),
  S("city", ["Gdje je ovdje bolnica?", "Where is there a hospital here?"], ["Zagreb je lijep grad.", "Zagreb is a beautiful city."], ["Jednu ulaznicu za muzej, molim.", "One ticket for the museum, please."], ["Most je blizu.", "The bridge is near."]),
  S("faith", ["Čitam Bibliju svaki dan.", "I read the Bible every day."], ["Bog je ljubav.", "God is love."], ["Molimo se zajedno.", "We pray together."], ["Sretan Božić cijeloj obitelji!", "Merry Christmas to the whole family!"]),
  S("reactions", ["Mislim da ne.", "I don't think so."], ["To je super ideja!", "That's a super idea!"], ["Možda imaš pravo.", "Maybe you're right."], ["Stvarno ne znaš?", "You really don't know?"]),
  S("home", ["Mama je u kuhinji.", "Mum is in the kitchen."], ["Hoćeš još čaja?", "Do you want more tea?"], ["Ručak je bio odličan.", "Lunch was excellent."], ["Gdje je svjetlo?", "Where is the light?"]),
  S("problems", ["Mobitel ne radi.", "The phone isn't working."], ["{Izgubio|Izgubila} sam ključ.", "I've lost my key."], ["Pomozite mi, molim.", "Help me, please."], ["Zovite policiju!", "Call the police!"]),
  S("opinions", ["To nije jako važno.", "It isn't very important."], ["Hrvatski nije lak.", "Croatian isn't easy."], ["Mislim da je to istina.", "I think it's true."], ["Što ti misliš?", "What do you think?"]),
  S("work", ["Moj šef je iz Amerike.", "My boss is from America."], ["Sutra ne radim.", "I'm not working tomorrow."], ["Sastanak je u deset.", "The meeting is at ten."], ["Trebam novo računalo.", "I need a new computer."]),
  S("describing", ["Imaš li novi auto?", "Do you have a new car?"], ["Voda je hladna.", "The water is cold."], ["Taj dvorac je jako star.", "That castle is very old."], ["Volim plavu boju.", "I like the colour blue."]),
  S("past", ["Jučer je padala kiša.", "It rained yesterday."], ["Gdje si {>bio|bila}?", "Where were you?"], ["{Vidio|Vidjela} sam Dubrovnik.", "I saw Dubrovnik."], ["Prošle godine sam {radio|radila} u Zagrebu.", "Last year I worked in Zagreb."]),
  S("future", ["Sutra ću raditi.", "I'll be working tomorrow."], ["Sljedeće godine idem u Hrvatsku.", "Next year I'm going to Croatia."], ["Hoćeš li doći u nedjelju?", "Will you come on Sunday?"], ["Čekat ćemo ovdje.", "We'll wait here."]),
  S("doing-now", ["Pijem kavu.", "I'm drinking coffee."], ["Djeca spavaju.", "The children are sleeping."], ["Što čitaš?", "What are you reading?"], ["Sada ne mogu razgovarati.", "I can't talk now."]),
  S("comparing", ["Ova kava je bolja.", "This coffee is better."], ["Moj brat je viši od tate.", "My brother is taller than dad."], ["Vlak je brži od autobusa.", "The train is faster than the bus."], ["Gdje je najbolje pivo?", "Where is the best beer?"]),
  S("connectors", ["Želim doći, ali nemam vremena.", "I want to come, but I have no time."], ["{Gladan|Gladna} sam i {žedan|žedna}.", "I'm hungry and thirsty."], ["Ako imaš vremena, nazovi me.", "If you have time, call me."], ["Neću doći jer pada kiša.", "I won't come, because it's raining."]),
  S("story", ["Jednog dana idem u Hrvatsku.", "One day I'm going to Croatia."], ["Na kraju je bilo lijepo.", "In the end it was nice."], ["Poslije toga smo išli kući.", "After that we went home."], ["To je duga priča.", "That's a long story."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
