// Ladder Rush: the ladders. Each entry is a start word, a target word, the
// shortest path between them (par, in steps) and the golden rung: the climb
// number that pays double. Picked by a generator from the game's own
// wordbook (see words.js); every ladder is solvable by construction, and
// the game checks every player guess against the same wordbook.
export const LADDERS = {
  "3": [
    {
      "start": "buy",
      "target": "gap",
      "par": 4,
      "golden": 2
    },
    {
      "start": "cup",
      "target": "wit",
      "par": 4,
      "golden": 2
    },
    {
      "start": "hue",
      "target": "ear",
      "par": 4,
      "golden": 2
    },
    {
      "start": "yen",
      "target": "dip",
      "par": 4,
      "golden": 2
    },
    {
      "start": "pun",
      "target": "web",
      "par": 4,
      "golden": 2
    },
    {
      "start": "fry",
      "target": "job",
      "par": 4,
      "golden": 2
    },
    {
      "start": "soy",
      "target": "cab",
      "par": 4,
      "golden": 2
    },
    {
      "start": "lay",
      "target": "won",
      "par": 4,
      "golden": 2
    },
    {
      "start": "pig",
      "target": "has",
      "par": 4,
      "golden": 2
    },
    {
      "start": "fox",
      "target": "put",
      "par": 4,
      "golden": 2
    },
    {
      "start": "rob",
      "target": "fan",
      "par": 4,
      "golden": 2
    },
    {
      "start": "sly",
      "target": "jam",
      "par": 4,
      "golden": 2
    },
    {
      "start": "aim",
      "target": "vat",
      "par": 4,
      "golden": 2
    },
    {
      "start": "joy",
      "target": "who",
      "par": 4,
      "golden": 2
    },
    {
      "start": "sin",
      "target": "wed",
      "par": 4,
      "golden": 2
    },
    {
      "start": "hay",
      "target": "dig",
      "par": 4,
      "golden": 2
    },
    {
      "start": "pod",
      "target": "jar",
      "par": 4,
      "golden": 2
    },
    {
      "start": "gut",
      "target": "yam",
      "par": 4,
      "golden": 2
    }
  ],
  "4": [
    {
      "start": "knee",
      "target": "show",
      "par": 4,
      "golden": 2
    },
    {
      "start": "gulf",
      "target": "mood",
      "par": 4,
      "golden": 2
    },
    {
      "start": "pear",
      "target": "yell",
      "par": 4,
      "golden": 2
    },
    {
      "start": "bulk",
      "target": "seal",
      "par": 4,
      "golden": 2
    },
    {
      "start": "deed",
      "target": "melt",
      "par": 4,
      "golden": 2
    },
    {
      "start": "tend",
      "target": "loud",
      "par": 4,
      "golden": 2
    },
    {
      "start": "foul",
      "target": "bowl",
      "par": 4,
      "golden": 2
    },
    {
      "start": "verb",
      "target": "hand",
      "par": 4,
      "golden": 2
    },
    {
      "start": "lawn",
      "target": "town",
      "par": 3,
      "golden": 2
    },
    {
      "start": "cart",
      "target": "fish",
      "par": 4,
      "golden": 2
    },
    {
      "start": "page",
      "target": "barn",
      "par": 4,
      "golden": 2
    },
    {
      "start": "cork",
      "target": "boil",
      "par": 4,
      "golden": 2
    },
    {
      "start": "camp",
      "target": "part",
      "par": 4,
      "golden": 2
    },
    {
      "start": "hear",
      "target": "west",
      "par": 4,
      "golden": 2
    },
    {
      "start": "glow",
      "target": "knew",
      "par": 4,
      "golden": 2
    },
    {
      "start": "hurl",
      "target": "case",
      "par": 4,
      "golden": 2
    },
    {
      "start": "week",
      "target": "bean",
      "par": 4,
      "golden": 2
    },
    {
      "start": "easy",
      "target": "same",
      "par": 4,
      "golden": 2
    }
  ],
  "5": [
    {
      "start": "shirt",
      "target": "shape",
      "par": 4,
      "golden": 2
    },
    {
      "start": "spare",
      "target": "sport",
      "par": 4,
      "golden": 2
    },
    {
      "start": "steel",
      "target": "sweat",
      "par": 4,
      "golden": 2
    },
    {
      "start": "white",
      "target": "those",
      "par": 4,
      "golden": 2
    },
    {
      "start": "tower",
      "target": "cover",
      "par": 3,
      "golden": 2
    },
    {
      "start": "lunch",
      "target": "teach",
      "par": 4,
      "golden": 2
    },
    {
      "start": "guide",
      "target": "slice",
      "par": 3,
      "golden": 2
    },
    {
      "start": "black",
      "target": "click",
      "par": 3,
      "golden": 2
    },
    {
      "start": "leave",
      "target": "phase",
      "par": 4,
      "golden": 2
    },
    {
      "start": "rough",
      "target": "coach",
      "par": 3,
      "golden": 2
    },
    {
      "start": "punch",
      "target": "peach",
      "par": 4,
      "golden": 2
    },
    {
      "start": "thing",
      "target": "truck",
      "par": 4,
      "golden": 2
    },
    {
      "start": "shake",
      "target": "stove",
      "par": 4,
      "golden": 2
    },
    {
      "start": "state",
      "target": "scope",
      "par": 4,
      "golden": 2
    },
    {
      "start": "storm",
      "target": "snake",
      "par": 4,
      "golden": 2
    },
    {
      "start": "boast",
      "target": "cease",
      "par": 4,
      "golden": 2
    },
    {
      "start": "lover",
      "target": "towel",
      "par": 3,
      "golden": 2
    },
    {
      "start": "beach",
      "target": "plate",
      "par": 4,
      "golden": 2
    }
  ]
};
