/* video_data.js: Dr. Sikazwe's recorded portions of his Exam 3 slides and, with the e1 prefix, of his Exam 1 slides (Louis, 2026-11-30). Four recordings (screen of the slides with his voice),
   files in video/ at the repository root. ch = [slide, start second, slide title]: the start of each slide was found by matching frames of the
   recording to the rendered slide images (deck/oo), then each start was moved 2 s earlier. Slides not in a recording have no button: 39 (the poll slide) and 32 (alpha 2 SAR, shown for about 10 seconds at the start of the glaucoma recording). topics = topic id -> list of [clip, first slide, last slide] shown in the topic hub; Exam 1 slides are the printed numbers (clean deck/mc page N; the topic cites count the file pages, one more from printed 22 on), printed slide 23 (cited 24, not assigned) is in no recording. */
/* Exam 4 (Louis, 2026-12-05): clips e4ah, e4cs (silent recording of an earlier term with captions; e4ah shows the 2024 deck, printed numbers one lower, titles mapped to deck/ck), e4dc, e4flu, e4pg (12/01 audio); starts found by matching frames to deck/ck, minus 2 s. */
(function () {
  const data = {
 "clips": {
  "otic": {
   "file": "video/sik-ex3-otic-slides-05-08.mp4",
   "title": "Earwax agents",
   "slides": "5–8",
   "sec": 716,
   "ch": [
    [
     5,
     0,
     "Otic Disorders - 1"
    ],
    [
     6,
     160,
     "Otic Disorders - 2"
    ],
    [
     7,
     262,
     "Otic Disorders - 3"
    ],
    [
     8,
     481,
     "Otic Disorders - 4"
    ]
   ]
  },
  "oral": {
   "file": "video/sik-ex3-oral-slides-15-21.mp4",
   "title": "Mouth: tooth decay, fluoride, rinses, fillings, whitening",
   "slides": "15–21",
   "sec": 1725,
   "ch": [
    [
     15,
     0,
     "Oral Disorders - 1"
    ],
    [
     16,
     145,
     "Oral Disorders - 2"
    ],
    [
     17,
     406,
     "Oral Disorders - 3"
    ],
    [
     18,
     589,
     "Oral Disorders - 4"
    ],
    [
     19,
     820,
     "Oral Disorders - 5"
    ],
    [
     20,
     1018,
     "Oral Disorders - 7"
    ],
    [
     21,
     1264,
     "Oral Disorders - 6"
    ]
   ]
  },
  "oph": {
   "file": "video/sik-ex3-ophthalmic-slides-27-31.mp4",
   "title": "Eye: how drugs enter, and the alpha 2 agonists",
   "slides": "27–31",
   "sec": 1174,
   "ch": [
    [
     27,
     0,
     "Ophthalmics"
    ],
    [
     28,
     184,
     "Glaucoma-1"
    ],
    [
     29,
     511,
     "Glaucoma - 2"
    ],
    [
     30,
     688,
     "Glaucoma - 3"
    ],
    [
     31,
     793,
     "Alpha 2 agonists - 1"
    ]
   ]
  },
  "glau": {
   "file": "video/sik-ex3-glaucoma-slides-33-48.mp4",
   "title": "Glaucoma drug classes and their chemistry",
   "slides": "33–48",
   "sec": 2443,
   "ch": [
    [
     33,
     0,
     "Beta antagonists - 1"
    ],
    [
     34,
     292,
     "Beta antagonists - 2"
    ],
    [
     35,
     484,
     "Carbonic Anhydrase Inhibitors (CAIs) - 1"
    ],
    [
     36,
     715,
     "Carbonic Anhydrase Inhibitors - 2"
    ],
    [
     37,
     943,
     "Carbonic Anhydrase Inhibitors - 3"
    ],
    [
     38,
     1090,
     "Carbonic Anhydrase Inhibitors - 4"
    ],
    [
     40,
     1204,
     "Cholinergic Agents - 1"
    ],
    [
     41,
     1510,
     "Cholinergic Agents - 2"
    ],
    [
     42,
     1573,
     "Cholinergic Agents - 3"
    ],
    [
     43,
     1891,
     "Question-2"
    ],
    [
     44,
     1909,
     "PG receptor (FP) agonists - 1"
    ],
    [
     45,
     2101,
     "PG receptor (FP) agonists - 2"
    ],
    [
     46,
     2137,
     "PG receptor (FP) agonists - 3"
    ],
    [
     47,
     2257,
     "selective PGE2 or EP2 receptor agonist - 4"
    ],
    [
     48,
     2368,
     "Rho Kinase (ROCK) Inhibitors"
    ]
   ]
  },
  "e1ecz": {
   "file": "video/sik-ex1-eczema-slides-07-09.mp4",
   "title": "Eczema drugs and the first poll",
   "slides": "7–9",
   "sec": 1035,
   "ch": [
    [
     7,
     0,
     "Eczema Pharmacotherapy-2"
    ],
    [
     8,
     475,
     "Eczema Pharmacotherapy-3"
    ],
    [
     9,
     796,
     "Polleve -1"
    ]
   ]
  },
  "e1uv": {
   "file": "video/sik-ex1-uv-terms-slide-12.mp4",
   "title": "UV radiation terms",
   "slides": "12",
   "sec": 335,
   "ch": [
    [
     12,
     0,
     "Terminology"
    ]
   ]
  },
  "e1top": {
   "file": "video/sik-ex1-topical-slides-15-22.mp4",
   "title": "Psoriasis topical agents, part 1",
   "slides": "15–22",
   "sec": 2103,
   "ch": [
    [
     15,
     0,
     "Topical Agents"
    ],
    [
     16,
     250,
     "Topical Agents-1"
    ],
    [
     17,
     484,
     "Topical Agents-2"
    ],
    [
     18,
     880,
     "Topicals Agents-3"
    ],
    [
     19,
     1114,
     "Polleve -2"
    ],
    [
     20,
     1138,
     "Topical Agents-4"
    ],
    [
     21,
     1690,
     "Topical Agents-5"
    ],
    [
     22,
     1876,
     "Topical Agents-6"
    ]
   ]
  },
  "e1topsys": {
   "file": "video/sik-ex1-topical-systemic-slides-24-33.mp4",
   "title": "Psoriasis topical and systemic agents",
   "slides": "24–33",
   "sec": 1937,
   "ch": [
    [
     24,
     0,
     "Topical Agents-8"
    ],
    [
     25,
     241,
     "Topical Agents-9"
    ],
    [
     26,
     619,
     "*Topical Agents-10"
    ],
    [
     27,
     967,
     "Topical Agents-11"
    ],
    [
     28,
     1159,
     "Topical/Oral Agents"
    ],
    [
     29,
     1294,
     "Systemic Agents"
    ],
    [
     30,
     1495,
     "Systemic Agents-1"
    ],
    [
     31,
     1612,
     "Polleve -3"
    ],
    [
     32,
     1666,
     "Systemic Agents-2"
    ],
    [
     33,
     1849,
     "Systemic Agents-3"
    ]
   ]
  },
  "e1acne": {
   "file": "video/sik-ex1-acne-slides-42-54.mp4",
   "title": "Acne treatments",
   "slides": "42–54",
   "sec": 1706,
   "ch": [
    [
     42,
     0,
     "Keratolytics-1"
    ],
    [
     43,
     277,
     "Keratolytics-2"
    ],
    [
     44,
     328,
     "Polleve -4"
    ],
    [
     45,
     394,
     "Keratolytics-3"
    ],
    [
     46,
     577,
     "Keratolytics-4"
    ],
    [
     47,
     688,
     "Retinoids"
    ],
    [
     48,
     763,
     "Retinoids-1"
    ],
    [
     49,
     898,
     "Retinoids-2"
    ],
    [
     50,
     982,
     "Retinoids-3"
    ],
    [
     51,
     1078,
     "Hormones (Estrogens)"
    ],
    [
     52,
     1171,
     "Hormones (Antiandrogens or AAs)"
    ],
    [
     53,
     1381,
     "Antibiotics"
    ],
    [
     54,
     1546,
     "Antibiotics (Tetracyclines)"
    ]
   ]
  },
  "e1sun": {
   "file": "video/sik-ex1-sunscreens-slides-60-65.mp4",
   "title": "Sunblocks and sunscreens",
   "slides": "60–65",
   "sec": 835,
   "ch": [
    [
     60,
     0,
     "Sunblocks"
    ],
    [
     61,
     112,
     "Sunscreens-1"
    ],
    [
     62,
     304,
     "Sunscreens-2"
    ],
    [
     63,
     406,
     "Sunscreens-3"
    ],
    [
     64,
     562,
     "Sunscreens-4"
    ],
    [
     65,
     757,
     "Sunscreens-5"
    ]
   ]
  },
  "e4ah": {
   "file": "video/sik-ex4-antihistamines-slides-11-19.mp4",
   "title": "Antihistamines: first and second generation",
   "slides": "11–19",
   "sec": 1405,
   "ch": [
    [
     11,
     0,
     "Antihistamines-5"
    ],
    [
     12,
     90,
     "Antihistamines-6"
    ],
    [
     13,
     183,
     "Antihistamines-7"
    ],
    [
     14,
     297,
     "Antihistamines-8"
    ],
    [
     15,
     381,
     "Antihistamines-9"
    ],
    [
     16,
     613,
     "Antihistamines-10"
    ],
    [
     17,
     648,
     "Antihistamines-11"
    ],
    [
     18,
     865,
     "Antihistamines-12"
    ],
    [
     19,
     1163,
     "Antihistamines-13"
    ]
   ],
   "pair": true,
   "pairNote": "The recording shows last term's slides, numbered one lower. Where this year's slide 15 has a chart, the recording shows a pill-bottle picture; where this year's slide 16 lists Emedastine, the recording lists Multi-cyclics."
  },
  "e4cs": {
   "file": "video/sik-ex4-cough-throat-slides-26-30.mp4",
   "title": "Cough and sore throat",
   "slides": "26–30",
   "sec": 628,
   "ch": [
    [
     26,
     0,
     "Cough/Sore Throat-1"
    ],
    [
     27,
     68,
     "Cough/Sore Throat-2"
    ],
    [
     28,
     230,
     "Cough/Sore Throat-3"
    ],
    [
     29,
     381,
     "Cough/Sore Throat-4"
    ],
    [
     30,
     460,
     "Cough/Sore Throat-5"
    ]
   ],
   "pair": true,
   "pairNote": "The recording shows last term's slides; their numbers match this year's."
  },
  "e4dc": {
   "file": "video/sik-ex4-decongestants-slides-34-35.mp4",
   "title": "Decongestants",
   "slides": "34–35",
   "sec": 940,
   "ch": [
    [
     34,
     0,
     "Cold & Flu-2"
    ],
    [
     35,
     724,
     "Cold & Flu-3"
    ]
   ]
  },
  "e4flu": {
   "file": "video/sik-ex4-flu-antivirals-slides-38-42.mp4",
   "title": "Influenza antivirals",
   "slides": "38–42",
   "sec": 639,
   "ch": [
    [
     38,
     0,
     "Cold & Flu-6"
    ],
    [
     39,
     236,
     "Cold & Flu-7"
    ],
    [
     40,
     339,
     "Cold & Flu-8"
    ],
    [
     41,
     375,
     "Cold & Flu-9"
    ],
    [
     42,
     508,
     "Cold & Flu-10"
    ]
   ]
  },
  "e4pg": {
   "file": "video/sik-ex4-pg-apap-nsaids-slides-46-61.mp4",
   "title": "Prostaglandins, acetaminophen and NSAIDs",
   "slides": "46–61",
   "sec": 2484,
   "ch": [
    [
     46,
     0,
     "Background: ARA & Prostaglandin Biosynthesis"
    ],
    [
     47,
     272,
     "Q: PG nomenclature"
    ],
    [
     48,
     395,
     "Background: Prostaglandins"
    ],
    [
     49,
     550,
     "Q: Role of ARA"
    ],
    [
     50,
     593,
     "APAP-1"
    ],
    [
     51,
     810,
     "APAP-2"
    ],
    [
     52,
     1173,
     "NSAIDs-1"
    ],
    [
     53,
     1284,
     "NSAIDs-2"
    ],
    [
     54,
     1358,
     "NSAIDs-3"
    ],
    [
     55,
     1603,
     "NSAIDs-4"
    ],
    [
     56,
     1685,
     "NSAIDs-5"
    ],
    [
     57,
     1867,
     "NSAIDs-6"
    ],
    [
     58,
     1911,
     "NSAIDs-7"
    ],
    [
     59,
     1942,
     "NSAIDs-8"
    ],
    [
     60,
     2136,
     "NSAIDs-9"
    ],
    [
     61,
     2354,
     "NSAIDs-10"
    ]
   ]
  }
 },
 "topics": {
  "oo-otic": [
   [
    "otic",
    4,
    9
   ]
  ],
  "oo-oral": [
   [
    "oral",
    15,
    25
   ]
  ],
  "oo-oph": [
   [
    "oph",
    26,
    30
   ]
  ],
  "oo-a2": [
   [
    "oph",
    31,
    32
   ]
  ],
  "oo-bb": [
   [
    "glau",
    33,
    34
   ]
  ],
  "oo-cai": [
   [
    "glau",
    35,
    38
   ]
  ],
  "oo-chol": [
   [
    "glau",
    40,
    43
   ]
  ],
  "oo-pg": [
   [
    "glau",
    44,
    48
   ]
  ],
  "s3-cris": [
   [
    "e1ecz",
    7,
    9
   ]
  ],
  "s3-jak": [
   [
    "e1ecz",
    8,
    8
   ]
  ],
  "s3-uv": [
   [
    "e1uv",
    12,
    12
   ]
  ],
  "s3-emol": [
   [
    "e1top",
    15,
    16
   ]
  ],
  "s3-anth": [
   [
    "e1top",
    17,
    19
   ]
  ],
  "s3-psor": [
   [
    "e1top",
    18,
    19
   ]
  ],
  "s3-gc": [
   [
    "e1top",
    20,
    22
   ]
  ],
  "s3-hc": [
   [
    "e1topsys",
    23,
    25
   ]
  ],
  "s4-vitd": [
   [
    "e1topsys",
    26,
    26
   ]
  ],
  "s4-limus": [
   [
    "e1topsys",
    27,
    27
   ],
   [
    "e1topsys",
    31,
    31
   ]
  ],
  "s4-psret": [
   [
    "e1topsys",
    28,
    28
   ]
  ],
  "s4-mtx": [
   [
    "e1topsys",
    29,
    30
   ]
  ],
  "s4-sys": [
   [
    "e1topsys",
    32,
    33
   ]
  ],
  "s4-kera": [
   [
    "e1acne",
    42,
    46
   ]
  ],
  "s4-ret": [
   [
    "e1acne",
    47,
    50
   ]
  ],
  "s4-horm": [
   [
    "e1acne",
    51,
    52
   ]
  ],
  "s4-abx": [
   [
    "e1acne",
    53,
    54
   ]
  ],
  "s4-sun": [
   [
    "e1sun",
    57,
    66
   ]
  ],
  "ka-h1": [
   [
    "e4ah",
    15,
    16
   ]
  ],
  "ka-g1": [
   [
    "e4ah",
    11,
    14
   ]
  ],
  "ka-g2": [
   [
    "e4ah",
    17,
    19
   ]
  ],
  "ka-cough": [
   [
    "e4cs",
    26,
    29
   ]
  ],
  "ka-la": [
   [
    "e4cs",
    30,
    30
   ]
  ],
  "ka-decon": [
   [
    "e4dc",
    34,
    35
   ]
  ],
  "kb-ada": [
   [
    "e4flu",
    38,
    38
   ]
  ],
  "kb-nai": [
   [
    "e4flu",
    39,
    41
   ]
  ],
  "kb-xof": [
   [
    "e4flu",
    42,
    42
   ]
  ],
  "kb-pg": [
   [
    "e4pg",
    46,
    49
   ]
  ],
  "kb-apap": [
   [
    "e4pg",
    50,
    51
   ]
  ],
  "kb-nsaid": [
   [
    "e4pg",
    52,
    53
   ]
  ],
  "kb-sal": [
   [
    "e4pg",
    54,
    57
   ]
  ],
  "kb-aaa": [
   [
    "e4pg",
    58,
    61
   ]
  ]
 },
 "guides": {
  "gdeck-ooo": {
   "id": "vidbox-sk3",
   "title": "Watch Dr. Sikazwe on the assigned slides",
   "sub": "His recorded explanation of the Exam 3 slides: otic, oral, ophthalmic and glaucoma. Each recording has buttons that jump to a slide.",
   "clips": [
    "otic",
    "oral",
    "oph",
    "glau"
   ]
  },
  "gdeck-mc": {
   "id": "vidbox-sk1",
   "title": "Watch Dr. Sikazwe on the assigned slides",
   "sub": "His recorded explanation of the Exam 1 slides he asked us to focus on. Slide numbers are the numbers printed on the slides. Each recording has buttons that jump to a slide.",
   "clips": [
    "e1ecz",
    "e1uv",
    "e1top",
    "e1topsys",
    "e1acne",
    "e1sun"
   ]
  },
  "gdeck-ska": {
   "id": "vidbox-sk4a",
   "title": "Watch Dr. Sikazwe on the assigned slides",
   "sub": "His recorded explanation of the Exam 4 slides he asked us to focus on: antihistamines (11–19), cough and sore throat (26–30) and decongestants (34, 35). The first two recordings are from an earlier term and have no sound; they show his words as captions and last term's slides, so this year's slide is shown beside them and changes with the recording, with notes on what he says and draws. The slide buttons use this year's numbers.",
   "clips": [
    "e4ah",
    "e4cs",
    "e4dc"
   ]
  },
  "gdeck-skb": {
   "id": "vidbox-sk4b",
   "title": "Watch Dr. Sikazwe on the assigned slides",
   "sub": "His recorded explanation of the Exam 4 slides he asked us to focus on: influenza antivirals (38–42) and prostaglandins, acetaminophen and NSAIDs (46–61), from the 12/01 lecture. Each recording has buttons that jump to a slide.",
   "clips": [
    "e4flu",
    "e4pg"
   ]
  }
 }
};
  if (typeof window !== 'undefined') window.VIDEO_DATA = data;
  if (typeof module !== 'undefined') module.exports = data;
})();
