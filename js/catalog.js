/**
 * Authentic July 2021 Netflix Catalog Data
 * All release dates and seasons reflect titles streaming on Netflix as of July 2021.
 */
(function (global) {
  const PROFILES = [
    { id: 'alex', name: 'Alex', color: '#E50914', isKids: false },
    { id: 'maya', name: 'Maya', color: '#0284c7', isKids: false },
    { id: 'kids', name: 'Kids', color: '#ec4899', isKids: true },
    { id: 'guest', name: 'Guest', color: '#eab308', isKids: false }
  ];

  const NOTIFICATIONS = [
    {
      id: 'n1',
      titleId: 'fear-street-1994',
      headline: 'Now Streaming: Fear Street Trilogy',
      subtext: 'Part 1: 1994, Part 2: 1978, and Part 3: 1666 — all three chapters available now.',
      date: 'July 2021'
    },
    {
      id: 'n2',
      titleId: 'outer-banks',
      headline: 'New Season Arrival',
      subtext: 'Outer Banks Season 2 premieres July 30. Catch up on Season 1 now.',
      date: 'July 30'
    },
    {
      id: 'n3',
      titleId: 'never-have-i-ever',
      headline: 'Season 2 Now Available',
      subtext: 'Never Have I Ever returns with 10 brand-new episodes.',
      date: 'July 15'
    },
    {
      id: 'n4',
      titleId: 'lupin',
      headline: 'Lupin: Part 2',
      subtext: 'Assane Diop’s pursuit of Hubert Pellegrini reaches a thrilling climax.',
      date: 'June 2021'
    }
  ];

  const TITLES = [
    {
      id: 'stranger-things',
      title: 'Stranger Things',
      type: 'series',
      isOriginal: true,
      featured: true,
      releaseYear: 2019,
      match: 99,
      maturity: 'TV-14',
      duration: '3 Seasons',
      hd: '4K Ultra HD',
      top10Rank: 4,
      progress: 68,
      genres: ['Sci-Fi', 'Horror', 'Drama'],
      tags: ['Ominous', 'Scary', '80s Nostalgia'],
      cast: ['Winona Ryder', 'David Harbour', 'Millie Bobby Brown', 'Finn Wolfhard'],
      synopsis: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
      palette: ['#2b0714', '#090a1a', '#e50914', '#38bdf8'],
      motif: 'upside-down',
      seasons: {
        1: [
          { num: 1, title: 'Chapter One: The Vanishing of Will Byers', runtime: '49m', desc: 'On his way home from a friend’s house, young Will sees something terrifying. Nearby, a sinister secret lurks in the depths of a government lab.' },
          { num: 2, title: 'Chapter Two: The Weirdo on Maple Street', runtime: '56m', desc: 'Lucas, Mike and Dustin try to talk to the girl they found in the woods. Hopper questions an anxious Joyce about an unsettling phone call.' },
          { num: 3, title: 'Chapter Three: Holly, Jolly', runtime: '52m', desc: 'An increasingly concerned Nancy looks for Barb and finds out what Jonathan’s been up to. Joyce is convinced Will is trying to talk to her.' }
        ],
        2: [
          { num: 1, title: 'Chapter One: MADMAX', runtime: '48m', desc: 'As the town preps for Halloween, a high-scoring rival shakes things up at the arcade, and a skeptical Hopper inspects a field of rotting pumpkins.' },
          { num: 2, title: 'Chapter Two: Trick or Treat, Freak', runtime: '56m', desc: 'After Will sees something terrible on trick-or-treat night, Mike wonders whether Eleven is still out there. Nancy wrestles with the truth about Barb.' }
        ],
        3: [
          { num: 1, title: 'Chapter One: Suzie, Do You Copy?', runtime: '51m', desc: 'Summer brings new jobs and budding romance. But the mood shifts when Dustin’s radio picks up a Russian broadcast, and Will senses something is wrong.' },
          { num: 2, title: 'Chapter Two: The Mall Rats', runtime: '50m', desc: 'Nancy and Jonathan follow a lead, Steve and Dustin embark on a secret mission, and Max and Eleven go shopping at Starcourt Mall.' }
        ]
      }
    },
    {
      id: 'fear-street-1994',
      title: 'Fear Street Part One: 1994',
      type: 'movie',
      isOriginal: true,
      featured: true,
      july2021Highlight: true,
      releaseYear: 2021,
      match: 96,
      maturity: 'R',
      duration: '1h 47m',
      hd: '4K Ultra HD',
      top10Rank: 1,
      genres: ['Horror', 'Mystery', 'Thriller'],
      tags: ['Gory', '90s Slasher', 'Chilling'],
      cast: ['Kiana Madeira', 'Olivia Scott Welch', 'Benjamin Flores Jr.', 'Maya Hawke'],
      synopsis: 'A circle of teenage friends accidentally encounter the ancient evil responsible for a series of brutal murders that have plagued their town for over 300 years. Welcome to Shadyside.',
      palette: ['#1e1b4b', '#09090b', '#ec4899', '#22d3ee'],
      motif: 'slasher'
    },
    {
      id: 'fear-street-1978',
      title: 'Fear Street Part Two: 1978',
      type: 'movie',
      isOriginal: true,
      july2021Highlight: true,
      releaseYear: 2021,
      match: 95,
      maturity: 'R',
      duration: '1h 50m',
      hd: '4K Ultra HD',
      top10Rank: 2,
      genres: ['Horror', 'Mystery'],
      tags: ['Suspenseful', 'Camp Slasher'],
      cast: ['Sadie Sink', 'Emily Rudd', 'Ryan Simpkins', 'McCabe Slye'],
      synopsis: 'Shadyside, 1978. School’s out for summer and the activities at Camp Nightwing are about to begin. But when another Shadysider is possessed with the urge to kill, the fun turns into a gruesome fight for survival.',
      palette: ['#431407', '#09090b', '#f97316', '#ef4444'],
      motif: 'slasher'
    },
    {
      id: 'fear-street-1666',
      title: 'Fear Street Part Three: 1666',
      type: 'movie',
      isOriginal: true,
      july2021Highlight: true,
      releaseYear: 2021,
      match: 94,
      maturity: 'R',
      duration: '1h 54m',
      hd: '4K Ultra HD',
      top10Rank: 3,
      genres: ['Horror', 'Mystery', 'Thriller'],
      tags: ['Dark', 'Supernatural', 'Ominous'],
      cast: ['Kiana Madeira', 'Ashley Zukerman', 'Gillian Jacobs', 'Sadie Sink'],
      synopsis: 'Thrust back to 1666, Deena learns the truth about Sarah Fier. Back in 1994, the friends fight for their lives — and Shadyside’s future.',
      palette: ['#1c1917', '#050505', '#dc2626', '#a3e635'],
      motif: 'upside-down'
    },
    {
      id: 'lupin',
      title: 'Lupin',
      type: 'series',
      isOriginal: true,
      featured: true,
      releaseYear: 2021,
      match: 97,
      maturity: 'TV-MA',
      duration: '2 Parts',
      hd: '4K Ultra HD',
      top10Rank: 5,
      progress: 42,
      genres: ['Crime', 'Mystery', 'Action'],
      tags: ['Clever', 'Stylish', 'Suspenseful'],
      cast: ['Omar Sy', 'Ludivine Sagnier', 'Clotilde Hesme', 'Hervé Pierre'],
      synopsis: 'Inspired by the adventures of Arsène Lupin, gentleman thief Assane Diop sets out to avenge his father for an injustice inflicted by a wealthy family.',
      palette: ['#0f172a', '#020617', '#38bdf8', '#fbbf24'],
      motif: 'paris',
      seasons: {
        1: [
          { num: 1, title: 'Chapter 1', runtime: '47m', desc: 'Years after a tragic injustice, Assane seeks to settle a score — and a debt — by stealing a diamond necklace from the Louvre.' },
          { num: 2, title: 'Chapter 2', runtime: '42m', desc: 'Assane hatches a plot to contact Comet, an inmate who steers him to a clue about Babakar’s demise.' }
        ],
        2: [
          { num: 6, title: 'Chapter 6', runtime: '42m', desc: 'Assane scrambles to find Raoul with Guédira on his trail. In an abandoned mansion, Leonard draws Assane into a trap.' },
          { num: 7, title: 'Chapter 7', runtime: '43m', desc: 'Hubert sets a trap for Assane, who’s one step ahead. Meanwhile, Claire knocks on an unexpected door.' }
        ]
      }
    },
    {
      id: 'the-witcher',
      title: 'The Witcher',
      type: 'series',
      isOriginal: true,
      featured: true,
      releaseYear: 2019,
      match: 96,
      maturity: 'TV-MA',
      duration: '1 Season',
      hd: '4K Ultra HD',
      genres: ['Sci-Fi', 'Action', 'Drama'],
      tags: ['Dark Fantasy', 'Gritty', 'Epic'],
      cast: ['Henry Cavill', 'Anya Chalotra', 'Freya Allan', 'Joey Batey'],
      synopsis: 'Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.',
      palette: ['#18181b', '#09090b', '#a1a1aa', '#f59e0b'],
      motif: 'witcher',
      seasons: {
        1: [
          { num: 1, title: 'The End’s Beginning', runtime: '61m', desc: 'Hostile townsfolk and a cunning mage greet Geralt in the town of Blaviken. Cintra’s crown princess flees as Nilfgaard invades.' },
          { num: 2, title: 'Four Marks', runtime: '60m', desc: 'Bullied and neglected, Yennefer accidentally finds a means of escape. Geralt’s hunt for a devil goes to hell.' },
          { num: 3, title: 'Betrayer Moon', runtime: '67m', desc: 'Geralt takes on another Witcher’s unfinished business in a kingdom stalked by a ferocious beast.' }
        ]
      }
    },
    {
      id: 'money-heist',
      title: 'Money Heist',
      type: 'series',
      isOriginal: true,
      releaseYear: 2020,
      match: 98,
      maturity: 'TV-MA',
      duration: '4 Parts',
      hd: '4K Ultra HD',
      progress: 80,
      genres: ['Crime', 'Thriller', 'Action'],
      tags: ['Adrenaline Rush', 'Clever', 'Spanish'],
      cast: ['Úrsula Corberó', 'Álvaro Morte', 'Itziar Ituño', 'Pedro Alonso'],
      synopsis: 'Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police to carry out his plan.',
      palette: ['#450a0a', '#09090b', '#ef4444', '#f8fafc'],
      motif: 'heist',
      seasons: {
        1: [
          { num: 1, title: 'Do as Planned', runtime: '47m', desc: 'The Professor recruits a young female robber and seven other criminals for a grand heist, targeting the Royal Mint of Spain.' },
          { num: 2, title: 'Lethal Negligence', runtime: '41m', desc: 'Hostage negotiator Raquel makes initial contact with the Professor, and one of the hostages is a crucial part of the thieves’ plans.' }
        ],
        4: [
          { num: 1, title: 'Game Over', runtime: '54m', desc: 'Anger and grief heighten tensions between the group. The Professor, while in mourning, attempts to make a daring and dangerous escape.' }
        ]
      }
    },
    {
      id: 'outer-banks',
      title: 'Outer Banks',
      type: 'series',
      isOriginal: true,
      july2021Highlight: true,
      releaseYear: 2021,
      match: 95,
      maturity: 'TV-MA',
      duration: '2 Seasons',
      hd: '4K Ultra HD',
      top10Rank: 6,
      genres: ['Drama', 'Mystery', 'Action'],
      tags: ['Steamy', 'Teen Drama', 'Treasure Hunt'],
      cast: ['Chase Stokes', 'Madelyn Cline', 'Madison Bailey', 'Jonathan Daviss'],
      synopsis: 'On an island of haves and have-nots, teen John B enlists his three best friends to hunt for a legendary treasure linked to his father’s disappearance.',
      palette: ['#0c4a6e', '#1e1b4b', '#f59e0b', '#38bdf8'],
      motif: 'paris',
      seasons: {
        1: [
          { num: 1, title: 'Pilot', runtime: '50m', desc: 'After a hurricane hits, John B, JJ, Pope and Kiara plunge headlong into danger and adventure when they find a mysterious sunken wreck.' }
        ],
        2: [
          { num: 1, title: 'The Gold', runtime: '50m', desc: 'John B and Sarah try to evade capture in the Bahamas while making a risky play for the $400 million in gold.' }
        ]
      }
    },
    {
      id: 'never-have-i-ever',
      title: 'Never Have I Ever',
      type: 'series',
      isOriginal: true,
      july2021Highlight: true,
      releaseYear: 2021,
      match: 93,
      maturity: 'TV-14',
      duration: '2 Seasons',
      hd: '4K Ultra HD',
      top10Rank: 7,
      genres: ['Comedy', 'Drama'],
      tags: ['Witty', 'Heartfelt', 'Teen'],
      cast: ['Maitreyi Ramakrishnan', 'Poorna Jagannathan', 'Darren Barnet', 'Jaren Lewison'],
      synopsis: 'After a traumatic year, an Indian-American teen just wants to spruce up her social status — but friends, family and feelings won’t make it easy on her.',
      palette: ['#4c1d95', '#0f172a', '#ec4899', '#facc15'],
      motif: 'regency',
      seasons: {
        1: [
          { num: 1, title: 'Pilot', runtime: '28m', desc: 'Eager to shed her uncool reputation, Devi kicks off sophomore year determined to become popular and land a boyfriend.' }
        ],
        2: [
          { num: 1, title: '...been a playa', runtime: '28m', desc: 'Devi juggles two boyfriends at once before her big move to India — until a new transfer student shakes up Sherman Oaks High.' }
        ]
      }
    },
    {
      id: 'atypical',
      title: 'Atypical',
      type: 'series',
      isOriginal: true,
      july2021Highlight: true,
      releaseYear: 2021,
      match: 94,
      maturity: 'TV-14',
      duration: '4 Seasons',
      hd: '4K Ultra HD',
      genres: ['Comedy', 'Drama'],
      tags: ['Heartwarming', 'Quirky', 'Feel-Good'],
      cast: ['Keir Gilchrist', 'Jennifer Jason Leigh', 'Brigette Lundy-Paine', 'Michael Rapaport'],
      synopsis: 'When a teen on the autism spectrum decides to get a girlfriend, his bid for more independence puts his whole family on a path of self-discovery.',
      palette: ['#164e63', '#09090b', '#22d3ee', '#fbbf24'],
      motif: 'default',
      seasons: {
        4: [
          { num: 1, title: 'Magical Bird #1', runtime: '32m', desc: 'Sam adjusts to life with Zahid as a roommate while Casey faces mounting pressure over her athletic and academic future.' }
        ]
      }
    },
    {
      id: 'sweet-tooth',
      title: 'Sweet Tooth',
      type: 'series',
      isOriginal: true,
      releaseYear: 2021,
      match: 94,
      maturity: 'TV-14',
      duration: '1 Season',
      hd: '4K Ultra HD',
      top10Rank: 9,
      genres: ['Sci-Fi', 'Drama', 'Action'],
      tags: ['Imaginative', 'Heartfelt', 'Post-Apocalyptic'],
      cast: ['Nonso Anozie', 'Christian Convery', 'Adeel Akhtar', 'Will Forte'],
      synopsis: 'On a perilous adventure across a post-apocalyptic world, a lovable boy who’s half-human and half-deer searches for a new beginning with a gruff protector.',
      palette: ['#14532d', '#09090b', '#84cc16', '#fbbf24'],
      motif: 'upside-down',
      seasons: {
        1: [
          { num: 1, title: 'Out of the Deep Woods', runtime: '52m', desc: 'Raised in a secluded forest cabin by his father, young Gus faces the dangers of the outside world for the first time.' }
        ]
      }
    },
    {
      id: 'shadow-and-bone',
      title: 'Shadow and Bone',
      type: 'series',
      isOriginal: true,
      releaseYear: 2021,
      match: 95,
      maturity: 'TV-14',
      duration: '1 Season',
      hd: '4K Ultra HD',
      genres: ['Sci-Fi', 'Action', 'Drama'],
      tags: ['Magic', 'Epic Fantasy', 'Suspenseful'],
      cast: ['Jessie Mei Li', 'Archie Renaux', 'Freddy Carter', 'Ben Barnes'],
      synopsis: 'Dark forces conspire against orphan mapmaker Alina Starkov when she unleashes an extraordinary power that could change the fate of her war-torn world.',
      palette: ['#1f2937', '#030712', '#f59e0b', '#60a5fa'],
      motif: 'witcher',
      seasons: {
        1: [
          { num: 1, title: 'A Searing Burst of Light', runtime: '48m', desc: 'To avoid being separated from Mal, Alina hatches a plan to join him on a perilous expedition across the Shadow Fold.' }
        ]
      }
    },
    {
      id: 'queens-gambit',
      title: 'The Queen’s Gambit',
      type: 'series',
      isOriginal: true,
      releaseYear: 2020,
      match: 99,
      maturity: 'TV-MA',
      duration: 'Limited Series',
      hd: '4K Ultra HD',
      progress: 88,
      genres: ['Drama'],
      tags: ['Cerebral', 'Critically Acclaimed', 'Period Piece'],
      cast: ['Anya Taylor-Joy', 'Bill Camp', 'Moses Ingram', 'Thomas Brodie-Sangster'],
      synopsis: 'In a 1950s orphanage, a young girl reveals an astonishing talent for chess and begins an unlikely journey to stardom while grappling with addiction.',
      palette: ['#292524', '#09090b', '#f59e0b', '#e7e5e4'],
      motif: 'chess',
      seasons: {
        1: [
          { num: 1, title: 'Openings', runtime: '59m', desc: 'Sent to an orphanage at age 9, Beth develops an uncanny knack for chess — and a growing dependence on the green tranquilizers given to the children.' },
          { num: 2, title: 'Exchanges', runtime: '65m', desc: 'Suddenly plunged into a confusing new life in suburbia, teenage Beth studies her high school classmates and plots to enter a chess tournament.' }
        ]
      }
    },
    {
      id: 'bridgerton',
      title: 'Bridgerton',
      type: 'series',
      isOriginal: true,
      releaseYear: 2020,
      match: 95,
      maturity: 'TV-MA',
      duration: '1 Season',
      hd: '4K Ultra HD',
      genres: ['Drama'],
      tags: ['Romantic', 'Scandalous', 'Period Piece'],
      cast: ['Phoebe Dynevor', 'Regé-Jean Page', 'Jonathan Bailey', 'Nicola Coughlan'],
      synopsis: 'The eight close-knit siblings of the Bridgerton family look for love and happiness in London high society.',
      palette: ['#1e3a5f', '#0f172a', '#93c5fd', '#fcd34d'],
      motif: 'regency',
      seasons: {
        1: [
          { num: 1, title: 'Diamond of the First Water', runtime: '57m', desc: 'Daphne Bridgerton debuts on London’s marriage market as a new gossip sheet sets high society abuzz and the handsome Duke of Hastings returns to town.' }
        ]
      }
    },
    {
      id: 'cobra-kai',
      title: 'Cobra Kai',
      type: 'series',
      isOriginal: true,
      releaseYear: 2021,
      match: 97,
      maturity: 'TV-14',
      duration: '3 Seasons',
      hd: '4K Ultra HD',
      progress: 35,
      genres: ['Action', 'Comedy', 'Drama'],
      tags: ['Nostalgic', 'Martial Arts', 'Rivalry'],
      cast: ['Ralph Macchio', 'William Zabka', 'Xolo Maridueña', 'Tanner Buchanan'],
      synopsis: 'Decades after the tournament that changed their lives, the rivalry between Johnny and Daniel reignites in this sequel to the "Karate Kid" films.',
      palette: ['#7f1d1d', '#09090b', '#facc15', '#ef4444'],
      motif: 'dojo',
      seasons: {
        1: [
          { num: 1, title: 'Ace Degenerate', runtime: '30m', desc: 'Down-and-out Johnny Lawrence seeks redemption by reopening the infamous Cobra Kai karate dojo, reigniting his rivalry with a now-successful Daniel LaRusso.' }
        ],
        3: [
          { num: 1, title: 'Aftermath', runtime: '32m', desc: 'The West Valley High brawl leaves Miguel fighting for his life and Daniel and Johnny reeling from the fallout.' }
        ]
      }
    },
    {
      id: 'dark',
      title: 'Dark',
      type: 'series',
      isOriginal: true,
      releaseYear: 2020,
      match: 98,
      maturity: 'TV-MA',
      duration: '3 Seasons',
      hd: '4K Ultra HD',
      genres: ['Sci-Fi', 'Mystery', 'Thriller'],
      tags: ['Mind-Bending', 'Ominous', 'German'],
      cast: ['Louis Hofmann', 'Lisa Vicari', 'Maja Schöne', 'Oliver Masucci'],
      synopsis: 'A missing child sets four families on a frantic hunt for answers as they unearth a mind-bending mystery that spans three generations.',
      palette: ['#18181b', '#020617', '#eab308', '#64748b'],
      motif: 'upside-down',
      seasons: {
        1: [
          { num: 1, title: 'Secrets', runtime: '52m', desc: 'In 2019, a local boy’s disappearance stokes fear in the residents of Winden, a small German town with a strange and tragic history.' }
        ]
      }
    },
    {
      id: 'ozark',
      title: 'Ozark',
      type: 'series',
      isOriginal: true,
      releaseYear: 2020,
      match: 97,
      maturity: 'TV-MA',
      duration: '3 Seasons',
      hd: '4K Ultra HD',
      genres: ['Crime', 'Drama', 'Thriller'],
      tags: ['Gritty', 'Dark', 'Suspenseful'],
      cast: ['Jason Bateman', 'Laura Linney', 'Sofia Hublitz', 'Julia Garner'],
      synopsis: 'A financial adviser drags his family from Chicago to the Missouri Ozarks, where he must launder $500 million in five years to appease a drug boss.',
      palette: ['#0f2942', '#020617', '#38bdf8', '#94a3b8'],
      motif: 'paris',
      seasons: {
        1: [
          { num: 1, title: 'Sugarwood', runtime: '59m', desc: 'After his business partner cheats a dangerous client, financial adviser Marty Byrde devises a radical plan to save his family by relocating to the Ozarks.' }
        ]
      }
    },
    {
      id: 'lucifer',
      title: 'Lucifer',
      type: 'series',
      isOriginal: true,
      releaseYear: 2021,
      match: 94,
      maturity: 'TV-14',
      duration: '5 Seasons',
      hd: '4K Ultra HD',
      genres: ['Crime', 'Sci-Fi', 'Drama'],
      tags: ['Witty', 'Slick', 'Supernatural'],
      cast: ['Tom Ellis', 'Lauren German', 'Kevin Alejandro', 'D.B. Woodside'],
      synopsis: 'Bored with being the Lord of Hell, the devil relocates to Los Angeles, where he opens a nightclub and forms a connection with a homicide detective.',
      palette: ['#3b0764', '#09090b', '#ef4444', '#fbbf24'],
      motif: 'heist',
      seasons: {
        5: [
          { num: 9, title: 'Family Dinner', runtime: '55m', desc: 'Lucifer and Amenadiel try to act civilly during a tense family dinner hosted by God himself.' }
        ]
      }
    },
    {
      id: 'army-of-the-dead',
      title: 'Army of the Dead',
      type: 'movie',
      isOriginal: true,
      releaseYear: 2021,
      match: 90,
      maturity: 'R',
      duration: '2h 28m',
      hd: '4K Ultra HD',
      genres: ['Action', 'Horror', 'Thriller'],
      tags: ['Explosive', 'Heist', 'Zombies'],
      cast: ['Dave Bautista', 'Ella Purnell', 'Omari Hardwick', 'Ana de la Reguera'],
      synopsis: 'After a zombie outbreak in Las Vegas, a group of mercenaries takes the ultimate gamble by venturing into the quarantine zone for the greatest heist ever.',
      palette: ['#4a044e', '#09090b', '#f43f5e', '#facc15'],
      motif: 'heist'
    },
    {
      id: 'gunpowder-milkshake',
      title: 'Gunpowder Milkshake',
      type: 'movie',
      isOriginal: true,
      july2021Highlight: true,
      releaseYear: 2021,
      match: 89,
      maturity: 'R',
      duration: '1h 54m',
      hd: '4K Ultra HD',
      top10Rank: 8,
      genres: ['Action', 'Thriller'],
      tags: ['Neon', 'Stylized', 'Adrenaline Rush'],
      cast: ['Karen Gillan', 'Lena Headey', 'Carla Gugino', 'Michelle Yeoh', 'Angela Bassett'],
      synopsis: 'Three generations of female assassins unite to fight back against the ruthless crime syndicate that took everything from them.',
      palette: ['#701a75', '#09090b', '#f472b6', '#22d3ee'],
      motif: 'slasher'
    },
    {
      id: 'blood-red-sky',
      title: 'Blood Red Sky',
      type: 'movie',
      isOriginal: true,
      july2021Highlight: true,
      releaseYear: 2021,
      match: 91,
      maturity: 'TV-MA',
      duration: '2h 03m',
      hd: '4K Ultra HD',
      top10Rank: 10,
      genres: ['Horror', 'Action', 'Thriller'],
      tags: ['Violent', 'Suspenseful', 'High-Stakes'],
      cast: ['Peri Baumeister', 'Carl Anton Koch', 'Alexander Scheer', 'Dominic Purcell'],
      synopsis: 'When a group of terrorists hijacks an overnight transatlantic flight, a mysteriously ill woman must unleash a monstrous secret to protect her young son.',
      palette: ['#7f1d1d', '#020617', '#dc2626', '#94a3b8'],
      motif: 'upside-down'
    },
    {
      id: 'mitchells-vs-machines',
      title: 'The Mitchells vs. the Machines',
      type: 'movie',
      isOriginal: true,
      isKidsFriendly: true,
      releaseYear: 2021,
      match: 98,
      maturity: 'PG',
      duration: '1h 54m',
      hd: '4K Ultra HD',
      genres: ['Comedy', 'Action', 'Kids'],
      tags: ['Hilarious', 'Heartfelt', 'Family'],
      cast: ['Abbi Jacobson', 'Danny McBride', 'Maya Rudolph', 'Eric André'],
      synopsis: 'A quirky, dysfunctional family’s road trip is upended when they find themselves in the middle of the robot apocalypse and suddenly become humanity’s unlikeliest last hope.',
      palette: ['#1d4ed8', '#1e1b4b', '#facc15', '#ec4899'],
      motif: 'dojo'
    },
    {
      id: 'enola-holmes',
      title: 'Enola Holmes',
      type: 'movie',
      isOriginal: true,
      isKidsFriendly: true,
      releaseYear: 2020,
      match: 93,
      maturity: 'PG-13',
      duration: '2h 03m',
      hd: '4K Ultra HD',
      genres: ['Mystery', 'Action', 'Drama'],
      tags: ['Witty', 'Charming', 'Adventure'],
      cast: ['Millie Bobby Brown', 'Henry Cavill', 'Sam Claflin', 'Helena Bonham Carter'],
      synopsis: 'While searching for her missing mother, intrepid teen Enola Holmes uses her sleuthing skills to outsmart big brother Sherlock and help a runaway lord.',
      palette: ['#14532d', '#1c1917', '#fbbf24', '#38bdf8'],
      motif: 'regency'
    },
    {
      id: 'extraction',
      title: 'Extraction',
      type: 'movie',
      isOriginal: true,
      releaseYear: 2020,
      match: 94,
      maturity: 'R',
      duration: '1h 57m',
      hd: '4K Ultra HD',
      genres: ['Action', 'Thriller'],
      tags: ['Gritty', 'Non-Stop Action', 'Intense'],
      cast: ['Chris Hemsworth', 'Rudhraksh Jaiswal', 'Randeep Hooda', 'Golshifteh Farahani'],
      synopsis: 'A hardened mercenary’s mission becomes a soul-searching race to survive when he’s sent into Bangladesh to rescue a drug lord’s kidnapped son.',
      palette: ['#78350f', '#09090b', '#f59e0b', '#ea580c'],
      motif: 'dojo'
    },
    {
      id: 'the-old-guard',
      title: 'The Old Guard',
      type: 'movie',
      isOriginal: true,
      releaseYear: 2020,
      match: 92,
      maturity: 'R',
      duration: '2h 05m',
      hd: '4K Ultra HD',
      genres: ['Action', 'Sci-Fi'],
      tags: ['Slick', 'Adrenaline Rush', 'Immortal Warriors'],
      cast: ['Charlize Theron', 'KiKi Layne', 'Matthias Schoenaerts', 'Chiwetel Ejiofor'],
      synopsis: 'Four undying warriors who’ve secretly protected humanity for centuries become targeted for their mysterious powers just as they discover a new immortal.',
      palette: ['#0f172a', '#09090b', '#60a5fa', '#e11d48'],
      motif: 'witcher'
    },
    {
      id: 'bird-box',
      title: 'Bird Box',
      type: 'movie',
      isOriginal: true,
      releaseYear: 2018,
      match: 91,
      maturity: 'R',
      duration: '2h 04m',
      hd: '4K Ultra HD',
      genres: ['Horror', 'Thriller', 'Sci-Fi'],
      tags: ['Chilling', 'Suspenseful', 'Post-Apocalyptic'],
      cast: ['Sandra Bullock', 'Trevante Rhodes', 'John Malkovich', 'Sarah Paulson'],
      synopsis: 'Five years after an ominous unseen presence drives most of society to suicide, a survivor and her two children make a desperate bid to reach safety.',
      palette: ['#1e293b', '#09090b', '#ef4444', '#cbd5e1'],
      motif: 'upside-down'
    },
    {
      id: 'black-mirror',
      title: 'Black Mirror',
      type: 'series',
      isOriginal: true,
      releaseYear: 2019,
      match: 96,
      maturity: 'TV-MA',
      duration: '5 Seasons',
      hd: '4K Ultra HD',
      genres: ['Sci-Fi', 'Thriller', 'Drama'],
      tags: ['Mind-Bending', 'Dystopian', 'Dark'],
      cast: ['Jesse Plemons', 'Cristin Milioti', 'Daniel Kaluuya', 'Bryce Dallas Howard'],
      synopsis: 'This sci-fi anthology series explores a twisted, high-tech near-future where humanity’s greatest innovations and darkest instincts collide.',
      palette: ['#09090b', '#020617', '#38bdf8', '#e5e7eb'],
      motif: 'chess',
      seasons: {
        4: [
          { num: 1, title: 'USS Callister', runtime: '76m', desc: 'Capt. Robert Daly presides over his crew with wisdom and courage. But a new recruit will soon discover nothing on this spaceship is what it seems.' }
        ]
      }
    },
    {
      id: 'bojack-horseman',
      title: 'BoJack Horseman',
      type: 'series',
      isOriginal: true,
      releaseYear: 2020,
      match: 97,
      maturity: 'TV-MA',
      duration: '6 Seasons',
      hd: 'HD',
      genres: ['Comedy', 'Drama'],
      tags: ['Witty', 'Bittersweet', 'Satire'],
      cast: ['Will Arnett', 'Aaron Paul', 'Amy Sedaris', 'Alison Brie'],
      synopsis: 'Meet the most beloved sitcom horse of the ’90s, 20 years later. He’s a curmudgeon with a heart of... not quite gold, but something like gold. Copper?',
      palette: ['#1e3a8a', '#09090b', '#f97316', '#facc15'],
      motif: 'dojo',
      seasons: {
        6: [
          { num: 15, title: 'The View from Halfway Down', runtime: '26m', desc: 'BoJack reconnects with faces from his past over an unforgettable dinner party.' }
        ]
      }
    },
    {
      id: 'narcos',
      title: 'Narcos',
      type: 'series',
      isOriginal: true,
      releaseYear: 2017,
      match: 96,
      maturity: 'TV-MA',
      duration: '3 Seasons',
      hd: '4K Ultra HD',
      genres: ['Crime', 'Drama'],
      tags: ['Gritty', 'Violent', 'Based on Real Life'],
      cast: ['Wagner Moura', 'Pedro Pascal', 'Boyd Holbrook', 'Alberto Ammann'],
      synopsis: 'The true story of Colombia’s infamously violent and powerful drug cartels fuels this gritty gangster drama series.',
      palette: ['#3f2e18', '#09090b', '#eab308', '#dc2626'],
      motif: 'heist',
      seasons: {
        1: [
          { num: 1, title: 'Descenso', runtime: '57m', desc: 'Chilean drug chemist Cockroach brings his product to Colombian smuggler Pablo Escobar, and DEA agent Steve Murphy joins the war on drugs.' }
        ]
      }
    },
    {
      id: 'resident-evil-id',
      title: 'Resident Evil: Infinite Darkness',
      type: 'series',
      isOriginal: true,
      july2021Highlight: true,
      releaseYear: 2021,
      match: 88,
      maturity: 'TV-MA',
      duration: '1 Season',
      hd: '4K Ultra HD',
      genres: ['Horror', 'Action', 'Sci-Fi'],
      tags: ['Dark', 'CGI Animation', 'Zombies'],
      cast: ['Nick Apostolides', 'Stephanie Panisello', 'Ray Chase', 'Jona Xiao'],
      synopsis: 'Years after the horrors of Raccoon City, Leon and Claire find themselves consumed by a dark conspiracy when a viral attack ravages the White House.',
      palette: ['#18181b', '#050505', '#dc2626', '#64748b'],
      motif: 'slasher',
      seasons: {
        1: [
          { num: 1, title: 'Episode 1', runtime: '26m', desc: 'Federal agent Leon S. Kennedy investigates a cyberattack at the White House just as zombies appear in the darkened halls.' }
        ]
      }
    },
    {
      id: 'trollhunters-titans',
      title: 'Trollhunters: Rise of the Titans',
      type: 'movie',
      isOriginal: true,
      isKidsFriendly: true,
      july2021Highlight: true,
      releaseYear: 2021,
      match: 92,
      maturity: 'TV-Y7',
      duration: '1h 46m',
      hd: '4K Ultra HD',
      genres: ['Action', 'Kids', 'Sci-Fi'],
      tags: ['Exciting', 'Animated', 'Adventure'],
      cast: ['Emile Hirsch', 'Lexi Medrano', 'Charlie Saxton', 'Kelsey Grammer'],
      synopsis: 'Heroes from the Trollhunters, 3Below and Wizards series team up to fight the Arcane Order for control over the magic that binds them all.',
      palette: ['#064e3b', '#09090b', '#34d399', '#38bdf8'],
      motif: 'witcher'
    },
    {
      id: 'vivo-preview',
      title: 'Wish Dragon',
      type: 'movie',
      isOriginal: true,
      isKidsFriendly: true,
      releaseYear: 2021,
      match: 91,
      maturity: 'PG',
      duration: '1h 38m',
      hd: '4K Ultra HD',
      genres: ['Comedy', 'Kids'],
      tags: ['Feel-Good', 'Magical', 'Family'],
      cast: ['Jimmy O. Yang', 'John Cho', 'Constance Wu', 'Natasha Liu Bordizzo'],
      synopsis: 'Determined teen Din is dying to reconnect with his childhood best friend when he meets a wish-granting dragon who shows him the magic of possibilities.',
      palette: ['#831843', '#1e1b4b', '#f472b6', '#fbbf24'],
      motif: 'dojo'
    }
  ];

  global.NetflixCatalog = {
    PROFILES,
    NOTIFICATIONS,
    TITLES
  };
})(window);
