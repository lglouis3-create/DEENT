/* video_data.js: Dr. Sikazwe's recorded portions of his Exam 3 slides (Louis, 2026-11-30). Four recordings (screen of the slides with his voice),
   files in video/ at the repository root. ch = [slide, start second, slide title]: the start of each slide was found by matching frames of the
   recording to the rendered slide images (deck/oo), then each start was moved 2 s earlier. Slides not in a recording have no button: 39 (the poll slide) and 32 (alpha 2 SAR, shown for about 10 seconds at the start of the glaucoma recording). topics = topic id -> [clip, first slide, last slide] shown in the topic hub. */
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
  }
 },
 "topics": {
  "oo-otic": [
   "otic",
   4,
   9
  ],
  "oo-oral": [
   "oral",
   15,
   25
  ],
  "oo-oph": [
   "oph",
   26,
   30
  ],
  "oo-a2": [
   "oph",
   31,
   32
  ],
  "oo-bb": [
   "glau",
   33,
   34
  ],
  "oo-cai": [
   "glau",
   35,
   38
  ],
  "oo-chol": [
   "glau",
   40,
   43
  ],
  "oo-pg": [
   "glau",
   44,
   48
  ]
 }
};
  if (typeof window !== 'undefined') window.VIDEO_DATA = data;
  if (typeof module !== 'undefined') module.exports = data;
})();
