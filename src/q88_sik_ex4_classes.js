/* q88_sik_ex4_classes.js: class-recognition items for the antihistamines on Dr. Sikazwe's Exam 4 reading list that no stem or key
   asked about before (2026-12-07 review: pyrilamine, antazoline, chlorcyclizine, dexbrompheniramine, dexchlorpheniramine, azatadine,
   phenindamine, acrivastine, emedastine). Deck f26DEENTACCFlu-FPImc.pdf, slides 10-14 (first-generation classes) and 17-20
   (second-generation classes); every fact is the slide's class list. Ids KA3-*. No transcript exists for these slides (taught 11/30).
   Left out: olopatadine (slide 14 lists it with the first-generation tricyclics and slide 23 as a dual-acting agent; q59 note 3);
   levmetamfetamine (already asked in q72 and q86). Brands are not asked (Louis, 2026-11-27).
   Slide 20 spells "Emadastine"; slide 16 and the standard name are "Emedastine", used here. Slide 14 spells "Phenindamine Tatrate". */
(() => {
const D = 'Allergy/Cough/Cold & Flu (f26DEENTACCFlu-FPImc.pdf)';
let n = 0;
const POS = [1, 3, 0, 2, 2, 0, 3, 1, 0];
// opts: [text, why]; the keyed option is first and is placed at a rotating position.
function mk(id, topic, sub, concept, stem, opts, teach, cite) {
  const k = POS[n++ % POS.length];
  const rest = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  rest.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  return {id, skill:'class', prof:'Sikazwe', tier:'new', topic, sub, concept, tags:['recall', 'class'], source:'slide',
          stem, options:rest, teach, cite: D + ' ' + cite};
}
QUESTIONS.push(

mk('KA3-001','ka-g1','edi','ka-f-pyril-class',
 'Pyrilamine belongs to which first-generation antihistamine class?', [
 ['Ethylenediamine','Slide 11: the ethylenediamines are tripelennamine, pyrilamine and antazoline.'],
 ['Propylamine','The propylamines are pheniramine, brompheniramine, dexbrompheniramine, chlorpheniramine, dexchlorpheniramine and triprolidine; pyrilamine is an ethylenediamine (slides 11 and 13).'],
 ['Piperazine','The piperazines are cyclizine, chlorcyclizine, meclizine and hydroxyzine; pyrilamine is an ethylenediamine (slides 11-12).'],
 ['Tricyclic','The first-generation tricyclics are azatadine, cyproheptadine, phenindamine, olopatadine and promethazine; pyrilamine is an ethylenediamine (slides 11 and 14).']],
 'Slide 11: ethylenediamines (tripelennamine, pyrilamine, antazoline) are less potent, with fewer side effects.', 'slides 11-14'),

mk('KA3-002','ka-g1','edi','ka-f-antaz-class',
 'Antazoline is in the same first-generation class as which drug?', [
 ['Tripelennamine','Slide 11: antazoline and tripelennamine are both ethylenediamines, with pyrilamine.'],
 ['Chlorpheniramine','Chlorpheniramine is a propylamine (slide 13); antazoline is an ethylenediamine (slide 11).'],
 ['Meclizine','Meclizine is a piperazine (slide 12); antazoline is an ethylenediamine (slide 11).'],
 ['Cyproheptadine','Cyproheptadine is a first-generation tricyclic (slide 14); antazoline is an ethylenediamine (slide 11).']],
 'Slide 11: ethylenediamines are tripelennamine, pyrilamine and antazoline.', 'slides 11-14'),

mk('KA3-003','ka-g1','pip','ka-f-chlorcyc-class',
 'Chlorcyclizine belongs to which first-generation antihistamine class?', [
 ['Piperazine','Slide 12: the piperazines are cyclizine, chlorcyclizine, meclizine and hydroxyzine.'],
 ['Ethylenediamine','The ethylenediamines are tripelennamine, pyrilamine and antazoline; chlorcyclizine is a piperazine (slides 11-12).'],
 ['Propylamine','The name sounds like chlorpheniramine, a propylamine, but chlorcyclizine is a piperazine, like cyclizine (slides 12-13).'],
 ['Ethanolamine','The ethanolamines are diphenhydramine, dimenhydrinate, doxylamine, carbinoxamine and clemastine; chlorcyclizine is a piperazine (slides 10 and 12).']],
 'Slide 12: piperazines (cyclizine, chlorcyclizine, meclizine, hydroxyzine) have slow onset and long duration of action.', 'slides 10-13'),

mk('KA3-004','ka-g1','pro','ka-f-dexbrom-class',
 'Which first-generation antihistamine is a propylamine?', [
 ['Dexbrompheniramine','Slide 13: dexbrompheniramine is a propylamine, with pheniramine, brompheniramine, chlorpheniramine, dexchlorpheniramine and triprolidine.'],
 ['Pyrilamine','Pyrilamine is an ethylenediamine (slide 11), not a propylamine (slide 13).'],
 ['Chlorcyclizine','Chlorcyclizine is a piperazine (slide 12), not a propylamine (slide 13).'],
 ['Azatadine','Azatadine is a first-generation tricyclic (slide 14), not a propylamine (slide 13).']],
 'Slide 13: propylamines are pheniramine, brompheniramine, dexbrompheniramine, chlorpheniramine, dexchlorpheniramine and triprolidine.', 'slides 11-14'),

mk('KA3-005','ka-g1','pro','ka-f-dexchlor-class',
 'Dexchlorpheniramine is in the same first-generation class as which drug?', [
 ['Brompheniramine','Slide 13: dexchlorpheniramine and brompheniramine are both propylamines.'],
 ['Cyclizine','Cyclizine is a piperazine (slide 12); dexchlorpheniramine is a propylamine (slide 13).'],
 ['Antazoline','Antazoline is an ethylenediamine (slide 11); dexchlorpheniramine is a propylamine (slide 13).'],
 ['Phenindamine','Phenindamine is a first-generation tricyclic (slide 14); dexchlorpheniramine is a propylamine (slide 13).']],
 'Slide 13: dexchlorpheniramine is a propylamine, like chlorpheniramine and the pheniramine family.', 'slides 11-14'),

mk('KA3-006','ka-g1','tri','ka-f-azat-class',
 'Azatadine belongs to which first-generation antihistamine class?', [
 ['Tricyclic','Slide 14: the first-generation tricyclics are azatadine, cyproheptadine, phenindamine, olopatadine and promethazine.'],
 ['Propylamine','The propylamines are the pheniramine family and triprolidine; azatadine is a tricyclic (slides 13-14).'],
 ['Piperazine','The piperazines are cyclizine, chlorcyclizine, meclizine and hydroxyzine; azatadine is a tricyclic (slides 12 and 14).'],
 ['Ethylenediamine','The ethylenediamines are tripelennamine, pyrilamine and antazoline; azatadine is a tricyclic (slides 11 and 14).']],
 'Slide 14: azatadine is a first-generation tricyclic.', 'slides 11-14'),

mk('KA3-007','ka-g1','tri','ka-f-phenind-class',
 'Phenindamine is in the same first-generation class as which drug?', [
 ['Promethazine','Slide 14: phenindamine and promethazine are both first-generation tricyclics.'],
 ['Triprolidine','Triprolidine is a propylamine (slide 13); phenindamine is a tricyclic (slide 14).'],
 ['Hydroxyzine','Hydroxyzine is a piperazine (slide 12); phenindamine is a tricyclic (slide 14).'],
 ['Pyrilamine','Pyrilamine is an ethylenediamine (slide 11); phenindamine is a tricyclic (slide 14).']],
 'Slide 14: first-generation tricyclics are azatadine, cyproheptadine, phenindamine, olopatadine and promethazine.', 'slides 11-14'),

mk('KA3-008','ka-g2','multi','ka-f-acriv-class',
 'Acrivastine belongs to which second-generation antihistamine class?', [
 ['Multicyclic','Slide 20: the multicyclics are acrivastine, levocabastine and emedastine.'],
 ['Piperidine','The second-generation piperidine is fexofenadine; acrivastine is a multicyclic (slides 17 and 20).'],
 ['Tricyclic','The second-generation tricyclics are loratadine and desloratadine; acrivastine is a multicyclic (slides 18 and 20).'],
 ['Piperazine','The second-generation piperazines are cetirizine and levocetirizine; acrivastine is a multicyclic (slides 19-20).']],
 'Slide 20: second-generation multicyclics are acrivastine, levocabastine and emedastine.', 'slides 17-20'),

mk('KA3-009','ka-g2','multi','ka-f-emed-class',
 'Emedastine is in the same second-generation class as which drug?', [
 ['Levocabastine','Slide 20: emedastine and levocabastine are both second-generation multicyclics, with acrivastine.'],
 ['Fexofenadine','Fexofenadine is the second-generation piperidine (slide 17); emedastine is a multicyclic (slide 20).'],
 ['Loratadine','Loratadine is a second-generation tricyclic (slide 18); emedastine is a multicyclic (slide 20).'],
 ['Cetirizine','Cetirizine is a second-generation piperazine (slide 19); emedastine is a multicyclic (slide 20).']],
 'Slide 20: multicyclics are acrivastine, levocabastine and emedastine.', 'slides 17-20')

);
})();
