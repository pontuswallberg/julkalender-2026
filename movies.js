/**
 * Calendar configuration & movie lineup for December 2026.
 * To reuse in future years, update `year`, `storageKey`, and the `MOVIES` list.
 *
 * Adding posters:
 * Paste any public image URL (for example: "https://image.tmdb.org/t/p/w500/...")
 * or a local file path (for example: "./posters/01-elf.webp") into each movie's
 * `poster` field. Leave `poster: ""` to hide the poster slot cleanly.
 */

const CALENDAR_CONFIG = {
  year: 2026,
  month: 12,
  // Standard IANA timezone identifier for Sweden (used internally, not displayed)
  timeZone: "Europe/Stockholm",
  storageKey: "julkalender_2026_v1",

  // Deterministic visual layout on the 24-door grid (6x4 desktop, 4x6 tablet, 3x8 mobile).
  // Door 1 is tucked into row 2; Door 24 sits near the heart of the calendar.
  doorOrder: [
    14, 3, 19, 8, 22, 11, 6, 17, 1, 20, 4, 15, 23, 9, 24, 12, 7, 18, 2, 16, 5,
    21, 13, 10,
  ],
};

const MOVIES = [
  {
    day: 1,
    title: "Elf",
    year: 2003,
    runtime: "1h 37m",
    genres: ["Comedy", "Family", "Fantasy"],
    whereToWatch: "Disney+ / Netflix / Prime Video",
    poster: "https://image.tmdb.org/t/p/w500/oOleziEempUPu96jkGs0Pj6tKxj.jpg",
    pitch:
      "Raised as an oversized elf at the North Pole, endlessly cheerful Buddy heads to New York City to find his biological father and remind a cynical world how Christmas works.",
  },
  {
    day: 2,
    title: "The Man with the Bag",
    year: 2026,
    runtime: "1h 51m",
    genres: ["Action", "Comedy", "Family"],
    whereToWatch: "Prime Video",
    poster: "https://image.tmdb.org/t/p/w500/s5nq2q5tB9N0nUYsZE9LR1BuQw6.jpg",
    pitch:
      "When Santa's iconic magic sack is swiped by a rogue elf, St. Nick recruits a sharp-witted former thief from the naughty list to pull off a holiday heist and save Christmas.",
  },
  {
    day: 3,
    title: "That Christmas",
    year: 2024,
    runtime: "1h 31m",
    genres: ["Animation", "Comedy", "Family"],
    whereToWatch: "Netflix",
    poster: "https://image.tmdb.org/t/p/w500/uR3uhztTAxGGK7Co0yyxVy4Gc7H.jpg",
    pitch:
      "An unforgettable blizzard hits a charming English seaside town, tangling up family plans, school plays, and even Santa's own schedule in a big-hearted holiday fable.",
  },
  {
    day: 4,
    title: "Die Hard",
    year: 1988,
    runtime: "2h 12m",
    genres: ["Action", "Thriller"],
    whereToWatch: "Apple TV",
    poster: "https://image.tmdb.org/t/p/w500/7Bjd8kfmDSOzpmhySpEhkUyK2oH.jpg",
    pitch:
      "Visiting Los Angeles for his estranged wife's office Christmas party, NYPD cop John McClane becomes the lone obstacle when armed intruders lock down Nakatomi Plaza.",
  },
  {
    day: 5,
    title: "Home Alone",
    year: 1990,
    runtime: "1h 43m",
    genres: ["Comedy", "Family"],
    whereToWatch: "Apple TV",
    poster: "https://image.tmdb.org/t/p/w500/onTSipZ8R3bliBdKfPtsDuHTdlL.jpg",
    pitch:
      "Accidentally left behind while his huge family flies to Paris, eight-year-old Kevin defends his suburban home from two bumbling burglars with gloriously inventive traps.",
  },
  {
    day: 6,
    specialLabel: "2nd Advent",
    title: "The Holiday",
    year: 2006,
    runtime: "2h 16m",
    genres: ["Romance", "Comedy"],
    whereToWatch: "Prime Video",
    poster: "https://image.tmdb.org/t/p/w500/h1ITOpvJN3Tw4Sy60w2QTfYMvdd.jpg",
    pitch:
      "Needing a fresh start before Christmas, two heartbroken strangers swap homes between a snowy Surrey cottage and a sunny Los Angeles villa, and unexpectedly find new warmth.",
  },
  {
    day: 7,
    title: "8-Bit Christmas",
    year: 2021,
    runtime: "1h 37m",
    genres: ["Comedy", "Family", "Nostalgia"],
    whereToWatch: "HBO Max",
    poster: "https://image.tmdb.org/t/p/w500/5YwaISdOwp8Zu6O7kwBeUn8a7Pu.jpg",
    pitch:
      "In late-1980s suburban Chicago, a determined ten-year-old schemes with his friends on an epic, laugh-out-loud quest to score the ultimate Christmas gift: a Nintendo Entertainment System.",
  },
  {
    day: 8,
    title: "In a Holidaze",
    year: 2026,
    runtime: "1h 47m",
    genres: ["Romance", "Comedy", "Fantasy"],
    whereToWatch: "Netflix",
    poster: "https://image.tmdb.org/t/p/w500/umvhsREOf98f4T6F1MIa6XlSJz6.jpg",
    pitch:
      "After a disastrous romantic misstep at her family's beloved snowy cabin, a twentysomething finds herself caught in a festive time loop until she figures out what truly makes her happy.",
  },
  {
    day: 9,
    title: "While You Were Sleeping",
    year: 1995,
    runtime: "1h 43m",
    genres: ["Romance", "Comedy"],
    whereToWatch: "Disney+",
    poster: "https://image.tmdb.org/t/p/w500/qNGO3ETcNwlWqK2kNRpbJSJRlos.jpg",
    pitch:
      "After rescuing her commuter crush from an oncoming train, a lonely Chicago transit worker is mistaken for his fiancée by his chaotic, lovable family over the holidays.",
  },
  {
    day: 10,
    title: "The Santa Clause",
    year: 1994,
    runtime: "1h 37m",
    genres: ["Comedy", "Family", "Fantasy"],
    whereToWatch: "Disney+",
    poster: "https://image.tmdb.org/t/p/w500/hvV2rI60qOYELT7tHHLpxtafnBZ.jpg",
    pitch:
      "An ordinary, skeptical dad accidentally triggers a magical fine-print contract on Christmas Eve, and slowly discovers he has been drafted as the new Santa Claus.",
  },
  {
    day: 11,
    title: "Ogifta par",
    year: 1997,
    runtime: "1h 26m",
    genres: ["Swedish", "Comedy", "Drama"],
    whereToWatch: "SF Anytime",
    poster: "https://image.tmdb.org/t/p/w500/hlJlp7MZBTnIJzc3ZuHoxLAnGeP.jpg",
    pitch:
      "Two contrasting couples retreat to a winter cabin for a cozy Christmas together, where simmering tensions and razor-sharp Swedish humor quickly unravel the holiday peace.",
  },
  {
    day: 12,
    title: "Home Alone 2: Lost in New York",
    year: 1992,
    runtime: "2h 00m",
    genres: ["Comedy", "Family", "Adventure"],
    whereToWatch: "Apple TV",
    poster: "https://image.tmdb.org/t/p/w500/uuitWHpJwxD1wruFl2nZHIb4UGN.jpg",
    pitch:
      "Boarding the wrong flight lands Kevin solo in Manhattan with his dad's credit card, a luxury suite at the Plaza Hotel, and an inevitable holiday rematch with the Wet Bandits.",
  },
  {
    day: 13,
    specialLabel: "St. Lucia's Day · 3rd Advent",
    title: "The Muppet Christmas Carol",
    year: 1992,
    runtime: "1h 25m",
    genres: ["Musical", "Family", "Comedy"],
    whereToWatch: "Disney+",
    poster: "https://image.tmdb.org/t/p/w500/ssrV29QSVVJuemBHho0Qx7pFYak.jpg",
    pitch:
      "Michael Caine plays Ebenezer Scrooge with total sincerity opposite Gonzo, Kermit, and the Muppets in one of the warmest, wittiest retellings of Dickens' classic ever filmed.",
  },
  {
    day: 14,
    title: "The Family Stone",
    year: 2005,
    runtime: "1h 43m",
    genres: ["Comedy", "Drama", "Romance"],
    whereToWatch: "Disney+",
    poster: "https://image.tmdb.org/t/p/w500/nlqw53HmTP7o3b2NDttYNOtsK4V.jpg",
    pitch:
      "An uptight Manhattan executive spends Christmas with her boyfriend's bohemian, tightly knit New England family, sparking a messy, heartfelt weekend of clashes and surprises.",
  },
  {
    day: 15,
    title: "Groundhog Day",
    year: 1993,
    runtime: "1h 41m",
    genres: ["Comedy", "Fantasy", "Romance"],
    whereToWatch: "Apple TV",
    poster: "https://image.tmdb.org/t/p/w500/gCgt1WARPZaXnq523ySQEUKinCs.jpg",
    pitch:
      "A grumpy TV weatherman sent to cover a snowy small-town festival wakes up trapped in the same winter morning over and over, forced to rethink how he treats everyone around him.",
  },
  {
    day: 16,
    title: "Tokyo Godfathers",
    year: 2003,
    runtime: "1h 32m",
    genres: ["Animation", "Drama", "Comedy"],
    whereToWatch: "Apple TV, Prime",
    poster: "https://image.tmdb.org/t/p/w500/sPC66btzQlzuRdPKiSDYZ5Hvxgc.jpg",
    pitch:
      "On a snowy Christmas Eve in Tokyo, three homeless friends discover an abandoned newborn and embark on a funny, miraculous overnight journey across the city to find her parents.",
  },
  {
    day: 17,
    title: "The Holdovers",
    year: 2023,
    runtime: "2h 13m",
    genres: ["Comedy", "Drama"],
    whereToWatch: "Apple TV, SF Anytime, Prime",
    poster: "https://image.tmdb.org/t/p/w500/VHSzNBTwxV8vh7wylo7O9CLdac.jpg",
    pitch:
      "Snowed in at a 1970 New England boarding school over winter break, a curmudgeonly history teacher, a sharp troubled student, and the grieving head cook form an unlikely bond.",
  },
  {
    day: 18,
    title: "En underbar jävla jul",
    year: 2015,
    runtime: "1h 48m",
    genres: ["Swedish", "Comedy", "Drama"],
    whereToWatch: "Netflix",
    poster: "https://image.tmdb.org/t/p/w500/zl1OZ5bRvHm1KhAiR7OVYvtfz8A.jpg",
    pitch:
      "Simon and Oscar invite both of their traditional families over for Christmas Eve with one huge piece of news to share, if they can survive the festive chaos long enough to tell them.",
  },
  {
    day: 19,
    title: "National Lampoon's Christmas Vacation",
    year: 1989,
    runtime: "1h 37m",
    genres: ["Comedy", "Classic"],
    whereToWatch: "Apple TV",
    poster: "https://image.tmdb.org/t/p/w500/oat42hUw8XzKYUmfy0YLAxYd484.jpg",
    pitch:
      "Clark Griswold is dead set on giving his family a picture-perfect, old-fashioned Christmas, only to battle 25,000 stubborn twinkle lights, wild relatives, and escalating disasters.",
  },
  {
    day: 20,
    specialLabel: "4th Advent",
    title: "White Christmas",
    year: 1954,
    runtime: "2h 00m",
    genres: ["Musical", "Romance", "Classic"],
    whereToWatch: "Prime, YouTube, Google Play",
    poster: "https://image.tmdb.org/t/p/w500/A5kBQsHKbIptxJyELEpHQJROCRj.jpg",
    pitch:
      "A pair of wartime buddies turned song-and-dance stars team up with a talented sister act to save a struggling Vermont inn, hoping for a snowfall just in time for Christmas.",
  },
  {
    day: 21,
    title: "How the Grinch Stole Christmas",
    year: 2000,
    runtime: "1h 44m",
    genres: ["Fantasy", "Comedy", "Family"],
    whereToWatch: "Disney+ / Netflix",
    poster: "https://image.tmdb.org/t/p/w500/8Cb5eOuidzi2l3oBA093WazikHR.jpg",
    pitch:
      "A delightfully theatrical green recluse plots to swipe every last ribbon and roast beast from Whoville, until one curious little Who challenges his whole view of the season.",
  },
  {
    day: 22,
    title: "Love Actually",
    year: 2003,
    runtime: "2h 15m",
    genres: ["Romance", "Comedy", "Drama"],
    whereToWatch: "Apple TV",
    poster: "https://image.tmdb.org/t/p/w500/7QPeVsr9rcFU9Gl90yg0gTOTpVv.jpg",
    pitch:
      "Across a twinkling London in the five weeks leading up to Christmas, nine overlapping stories trace awkward crushes, steadfast friendships, heartbreak, and grand romantic gestures.",
  },
  {
    day: 23,
    title: "Tomten är far till alla barnen",
    year: 1999,
    runtime: "1h 35m",
    genres: ["Swedish", "Dark Comedy"],
    whereToWatch: "Netflix / Prime Video",
    poster: "https://image.tmdb.org/t/p/w500/20xZjYZqeZXw3qEghOtWQ8Ckjkf.jpg",
    pitch:
      "Sara invites all of her ex-husbands and their new families for a harmonious Swedish Christmas Eve, until one unexpected dinner announcement turns the evening into glorious mayhem.",
  },
  {
    day: 24,
    specialLabel: "Christmas Eve",
    title: "Sagan om Karl-Bertil Jonssons julafton",
    year: 2021,
    runtime: "1h 44m",
    genres: ["Swedish", "Family", "Drama"],
    whereToWatch: "Netflix (or free on Cineasterna)",
    poster: "https://image.tmdb.org/t/p/w500/105kVP54fB2mxIdtirFUML4I9xF.jpg",
    pitch:
      "Inspired by Robin Hood and Tage Danielsson's beloved Swedish classic, fourteen-year-old Karl-Bertil takes a holiday post-office job and quietly redistributes luxury Christmas parcels to the poor.",
  },
];
