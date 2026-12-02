/* hub_data_ex4.js: the Guides sections each Exam 4 topic page shows in its Learn step (2026-12-02). Same shape as hub_data.js;
   added to HUB_DATA, which loads first. Dr. Smith's and Dr. Sikazwe's Exam 4 topics have no Guides pages yet. */
(function () {
  if (typeof HUB_DATA === 'undefined') return;
  Object.assign(HUB_DATA, {
    'la-ar-patho': {guide: ['gobj-lna-1']}, 'la-ar-assess': {guide: ['gobj-lna-2']}, 'la-ar-nondrug': {guide: ['gobj-lna-3']},
    'la-ar-ins': {guide: ['gobj-lna-3']}, 'la-ar-other': {guide: ['gobj-lna-3']}, 'la-ar-plan': {guide: ['gobj-lna-4']},
    'la-ar-follow': {guide: ['gobj-lna-5']},
    'la-ah-present': {guide: ['gobj-lnb-1', 'gobj-lnb-2']}, 'la-ah-treat': {guide: ['gobj-lnb-3']}, 'la-ah-couns': {guide: ['gobj-lnb-4']},
    'la-ms-patho': {guide: ['gobj-lnb-5']}, 'la-ms-plan': {guide: ['gobj-lnb-6', 'gobj-lnb-7']},
    'lc-collect': {guide: ['gobj-lnc-1']}, 'lc-diff': {guide: ['gobj-lnc-2']}, 'lc-nondrug': {guide: ['gobj-lnc-3']},
    'lc-decon': {guide: ['gobj-lnc-3']}, 'lc-cough-rx': {guide: ['gobj-lnc-4']}, 'lc-counsel': {guide: ['gobj-lnc-4']},
    'lc-fever': {guide: ['gobj-lnc-5']}, 'lc-fever-rx': {guide: ['gobj-lnc-6']}
  });
})();
