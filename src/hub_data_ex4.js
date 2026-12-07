/* hub_data_ex4.js: the Guides sections each Exam 4 topic page shows in its Learn step (2026-12-02). Same shape as hub_data.js;
   added to HUB_DATA, which loads first. All Exam 4 topics link their Guides sections. */
(function () {
  if (typeof HUB_DATA === 'undefined') return;
  Object.assign(HUB_DATA, {
    'la-ar-patho': {guide: ['gobj-lna-1']}, 'la-ar-assess': {guide: ['gobj-lna-2']}, 'la-ar-nondrug': {guide: ['gobj-lna-3']},
    'la-ar-ins': {guide: ['gobj-lna-3']}, 'la-ar-other': {guide: ['gobj-lna-3']}, 'la-ar-plan': {guide: ['gobj-lna-4']},
    'la-ar-follow': {guide: ['gobj-lna-5']},
    'la-ah-present': {guide: ['gobj-lnb-1', 'gobj-lnb-2']}, 'la-ah-treat': {guide: ['gobj-lnb-3']}, 'la-ah-couns': {guide: ['gobj-lnb-4']},
    'la-ms-patho': {guide: ['gobj-lnb-5']}, 'la-ms-plan': {guide: ['gobj-lnb-6', 'gobj-lnb-7']},
    'lc-collect': {guide: ['gobj-lnc-1', 'gobj-lnc-7', 'gobj-lnc-8']}, 'lc-diff': {guide: ['gobj-lnc-2']}, 'lc-nondrug': {guide: ['gobj-lnc-3']},
    'lc-decon': {guide: ['gobj-lnc-3', 'gobj-lnc-8']}, 'lc-cough-rx': {guide: ['gobj-lnc-4']}, 'lc-counsel': {guide: ['gobj-lnc-4']},
    'lc-fever': {guide: ['gobj-lnc-5']}, 'lc-fever-rx': {guide: ['gobj-lnc-6']},
    // Dr. Smith (11/24) and Dr. Sikazwe (11/30, 12/01) Exam 4 Guides
    'sa-hist': {guide: ['gobj-sca-1']}, 'sa-ah': {guide: ['gobj-sca-2', 'gobj-sca-3']}, 'sa-gen': {guide: ['gobj-sca-3', 'gobj-sca-4']},
    'sa-mc': {guide: ['gobj-sca-5', 'gobj-sca-6']}, 'sa-lt': {guide: ['gobj-sca-7']}, 'sa-dec': {guide: ['gobj-sca-8', 'gobj-sca-9']},
    'sb-dc-nose': {guide: ['gobj-scb-1']}, 'sb-dc-drugs': {guide: ['gobj-scb-1']}, 'sb-cough': {guide: ['gobj-scb-2', 'gobj-scb-3']},
    'sb-topical': {guide: ['gobj-scb-3', 'gobj-scb-4']}, 'sb-nsaid': {guide: ['gobj-scb-5']}, 'sb-apap': {guide: ['gobj-scb-6']},
    'sb-apod': {guide: ['gobj-scb-7']},
    'ka-hist': {guide: ['gobj-ska-1']}, 'ka-h1': {guide: ['gobj-ska-2']}, 'ka-g1': {guide: ['gobj-ska-3']}, 'ka-g2': {guide: ['gobj-ska-4']},
    'ka-mast': {guide: ['gobj-ska-5']}, 'ka-cough': {guide: ['gobj-ska-6']}, 'ka-la': {guide: ['gobj-ska-7']}, 'ka-decon': {guide: ['gobj-ska-8']},
    'kb-ada': {guide: ['gobj-skb-1']}, 'kb-nai': {guide: ['gobj-skb-2']}, 'kb-xof': {guide: ['gobj-skb-3']}, 'kb-pg': {guide: ['gobj-skb-4']},
    'kb-apap': {guide: ['gobj-skb-5'], fig: ['kb-apap-napqi']}, 'kb-nsaid': {guide: ['gobj-skb-6']}, 'kb-sal': {guide: ['gobj-skb-7']}, 'kb-aaa': {guide: ['gobj-skb-8']}
  });
})();

// drawn structures (Atlas, Dr. Sikazwe's Exam 4 deck) on his Exam 4 topic pages
(function () {
  const A = {"ka-hist": ["l-histidine", "histamine"], "ka-h1": ["board:k-ah1", "board:k-ah2"], "ka-g1": ["board:k-ah1"], "ka-g2": ["board:k-ah2"], "ka-mast": ["board:k-mast"], "ka-cough": ["morphine", "codeine", "hydrocodone", "dextromethorphan", "benzonatate", "chlophedianol"], "ka-la": ["benzocaine (throat)", "n-hydroxybenzocaine", "lidocaine", "dyclonine", "phenol"], "ka-decon": ["board:k-decon"], "kb-ada": ["amantadine", "rimantadine"], "kb-nai": ["sialic acid oxocarbenium", "oseltamivir", "oseltamivir carboxylate", "zanamivir", "peramivir"], "kb-xof": ["baloxavir marboxil", "baloxavir acid"], "kb-pg": ["arachidonic acid"], "kb-apap": ["acetaminophen", "napqi", "acetylcysteine"], "kb-nsaid": ["salicylic acid (nsaid core)", "aspirin", "ibuprofen", "naproxen"], "kb-sal": ["board:k-sal"], "kb-aaa": ["board:k-aaa"]};
  Object.keys(A).forEach(k => { if (HUB_DATA[k]) HUB_DATA[k].atlas = A[k]; });
})();

// Exam 4 drug cards (druglist_fcca.js) on the Exam 4 topic pages (2026-12-04): a card is listed when its name or brand appears in the stem or
// keyed answer of at least two of the topic's questions (lowYield items left out), most-named first. Rebuilt by hand from that rule.
(function () {
  const D = {"sa-gen": ["fc-fexofenadine", "fc-dph-cc", "fc-dph-misc", "fc-loratadine", "fc-dimenhydrinate", "fc-promethazine", "fc-cyproheptadine"], "sa-mc": ["fc-cromolyn"], "sa-lt": ["fc-montelukast"], "sa-dec": ["fc-pseudoephedrine", "fc-oxymetazoline", "fc-phenylephrine"], "sb-dc-drugs": ["fc-oxymetazoline"], "sb-cough": ["fc-dxm", "fc-benzonatate", "fc-hyd-cpm", "fc-promethazine"], "sb-topical": ["fc-guaifenesin", "fc-camph-menth", "fc-menthol", "fc-nac", "fc-dxm"], "sb-nsaid": ["fc-ibuprofen"], "sb-apap": ["fc-apap"], "sb-apod": ["fc-apap", "fc-nac"], "ka-h1": ["fc-cetirizine", "fc-hydroxyzine-hcl", "fc-hydroxyzine-pam"], "ka-g1": ["fc-meclizine"], "ka-cough": ["fc-benzonatate", "fc-dxm", "fc-hyd-cpm"], "ka-decon": ["fc-pseudoephedrine", "fc-phenylephrine"], "kb-apap": ["fc-apap", "fc-nac"], "kb-aaa": ["fc-ibuprofen"], "la-ar-ins": ["fc-fexofenadine", "fc-loratadine", "fc-cetirizine", "fc-desloratadine", "fc-flu-prop", "fc-budesonide"], "la-ar-other": ["fc-pseudoephedrine", "fc-oxymetazoline", "fc-azelastine", "fc-cromolyn", "fc-montelukast"], "la-ar-plan": ["fc-flu-prop", "fc-loratadine", "fc-azelastine", "fc-budesonide", "fc-oxymetazoline"], "la-ar-follow": ["fc-flu-prop", "fc-azelastine", "fc-oxymetazoline"], "la-ah-treat": ["fc-dph-cc", "fc-dph-misc"], "la-ms-plan": ["fc-scopolamine", "fc-promethazine", "fc-dimenhydrinate", "fc-meclizine"], "lc-decon": ["fc-pseudoephedrine", "fc-dph-cc", "fc-oxymetazoline", "fc-dph-misc", "fc-chlorpheniramine", "fc-dxm"], "lc-cough-rx": ["fc-dxm", "fc-guaifenesin", "fc-benzocaine", "fc-benzonatate", "fc-menthol", "fc-camph-menth"], "lc-counsel": ["fc-dxm", "fc-guaifenesin"], "lc-fever-rx": ["fc-apap", "fc-ibuprofen"]};
  Object.keys(D).forEach(k => { if (HUB_DATA[k]) HUB_DATA[k].drugs = D[k]; });
})();
