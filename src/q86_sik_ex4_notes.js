/* q86_sik_ex4_notes.js: harder items on Dr. Sikazwe's Exam 4 deck f26DEENTACCFlu-FPImc.pdf (Exam 4, Mon 12/7).
   Sources: the deck (slide N = PDF page); DEENT_Lecture_12.01_transcript.txt, lines 1-10 (T@n = character offset,
   cited 12/01); and DEENT_11.30_Sikazwe_Transcript_2025rec.md, a transcript Louis had made from the captions of his
   silent 2025 recording (clips P01-P05; times are clip minute:second). Ids KN-001.. ; topics and subtopics are in
   q58 (ka-*) and q61 (kb-*).
   Louis's lecture notes: KN-001, KN-003, KN-005 and KN-011 rest on the values and enzyme names he copied onto the
   deck from the board, read together with the 12/01 transcript passage each note explains, because the captions of
   those passages are garbled: KN-001 the board log P values (the transcript names them beside drug names it mishears
   as "nezo"); KN-003 that carboxylesterases activate oseltamivir ("rapidly by. She is", T@16107); KN-005 that alcohol
   induces CYP2E1 ("going to 20... 20 C enzyme", T@32247); KN-011 that aspirin's glycine conjugation runs through an
   acyl-CoA synthetase ("a seal. Synth", T@40976). No item quotes the notes.
   Left out: no adamantane cage-mechanism item (no course source states one beyond lipophilicity and CNS effects). */
(() => {
const D = 'Allergy/Cough/Cold & Flu/Fever/Pain/Inflammation (f26DEENTACCFlu-FPImc.pdf)';
const R = '2025 recording';
// opts: [text, why]; the keyed option is first; k = 0..3 is the place it takes among the options.
function mk(id, topic, sub, skill, tags, concept, stem, k, opts, teach, cite, extra) {
  const options = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  options.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  return Object.assign({id, skill, prof:'Sikazwe', tier:'new', topic, sub, concept, tags, source:'both',
          stem, options, teach, cite: D + ' ' + cite}, extra || {});
}
QUESTIONS.push(

// ---- decongestants (slides 34-36) ----
Object.assign(mk('KN-001','ka-decon','logp','chem',['hard','reasoning'],'kn-decon-hydrophilic-nonmao',
 'Four decongestants are drawn as 1 to 4. Which one is both hydrophilic (log P under 1) and not a substrate for monoamine oxidase?', 1, [
 ['Structure 1','Structure 1 is pseudoephedrine: its log P is below 1, so it is hydrophilic, and it carries the alpha-methyl group, so it resists MAO (slide 34; T@5534-6250).'],
 ['Structure 4','Structure 4 is phenylephrine: also hydrophilic (log P below 1), but it lacks the alpha-methyl group and is vulnerable to MAO and to phase 2 metabolism (slide 34; T@9300-10010).'],
 ['Structure 3','Structure 3 is levmetamfetamine: it resists MAO, but its log P is about 2, so it is one of the two lipophilic agents, not hydrophilic (slide 34; T@5671-6250).'],
 ['Structure 2','Structure 2 is propylhexedrine: it resists MAO, but its log P is about 2 to 3, so it is lipophilic, not hydrophilic (slide 34; T@5671-6250).']],
 'Of the four, two are lipophilic (levmetamfetamine log P 2, propylhexedrine log P 2 to 3) and two are hydrophilic (phenylephrine and pseudoephedrine, log P below 1). The hydrophilic pair splits on MAO: phenylephrine is MAO-vulnerable, while pseudoephedrine keeps the alpha-methyl group and resists MAO (slide 34; T@5534-6250).',
 'slide 34; T@5534 12/01'), {img:'sk4a-decon4a'}),

Object.assign(mk('KN-002','ka-decon','route','chem',['hard','chem'],'kn-decon-not-phenethylamine',
 'Four decongestants are drawn as A to D. Which one is not a true phenethylamine?', 2, [
 ['Structure C','C is propylhexedrine: its ring is a saturated cyclohexane, not an aromatic ring, so it only mimics the phenethylamine structure (T@7391-7491).'],
 ['Structure B','B is phenylephrine: an aromatic ring, a two-carbon spacer and an amine, so it is a true phenethylamine (T@7200-7391).'],
 ['Structure D','D is pseudoephedrine: an aromatic ring, a two-carbon spacer and an amine, so it is a true phenethylamine (T@7200-7391).'],
 ['Structure A','A is levmetamfetamine: an aromatic ring, a two-carbon spacer and an amine, so it is a true phenethylamine (T@7200-7391).']],
 'A phenethylamine has a phenyl ring joined to an amine by a two-carbon chain. Three of the four fit; propylhexedrine replaces the aromatic ring with a saturated cyclohexane, so it is a mimetic, not a true phenethylamine (T@7200-7491).',
 'slide 34; T@7391 12/01'), {img:'sk4a-decon4b'}),

// ---- anti-influenza prodrugs (slides 40, 42) ----
mk('KN-003','kb-nai','adme','pk',['hard','reasoning'],'kn-nai-ce-contrast',
 'Oseltamivir and baloxavir marboxil are both prodrugs activated by hydrolysis. Which statement contrasts the enzymes that activate them?', 0, [
 ['Carboxylesterases activate oseltamivir; AADAC activates baloxavir marboxil','Oseltamivir is an ester hydrolyzed by carboxylesterases to its acid; baloxavir marboxil is a carbonate cleaved by intestinal AADAC, which is not a carboxylesterase (slides 40, 42; T@16107, T@18188).'],
 ['Carboxylesterases activate both drugs to their active forms','Baloxavir marboxil is cleaved by intestinal AADAC, a deacetylase, not by a carboxylesterase (slide 42; T@18188).'],
 ['AADAC activates oseltamivir; carboxylesterases activate baloxavir marboxil','The two enzymes are reversed: carboxylesterases activate oseltamivir, and AADAC activates baloxavir marboxil (slides 40, 42; T@16107, T@18188).'],
 ['Intestinal AADAC, not a carboxylesterase, activates both drugs','Oseltamivir is activated by carboxylesterases; only baloxavir marboxil uses AADAC (slides 40, 42; T@16107, T@18188).']],
 'Oseltamivir is an ethyl ester that carboxylesterases hydrolyze rapidly to the free acid needed for activity. Baloxavir marboxil is a carbonate prodrug cleaved by intestinal arylacetamide deacetylase (AADAC), a separate enzyme that is not a carboxylesterase (slides 40, 42; T@16107, T@18188).',
 'slides 40, 42; T@18188 12/01'),

// ---- acetaminophen (slide 51) ----
mk('KN-005','kb-apap','met','pk',['hard','reasoning'],'kn-apap-alcohol-2e1',
 'A patient who drinks alcohol regularly takes an overdose of acetaminophen and is at greater risk of liver injury than a non-drinker. Which change explains the higher risk?', 1, [
 ['Alcohol induces CYP2E1, which converts more acetaminophen to NAPQI','Alcohol raises CYP2E1 activity, so more of the overdose is oxidized to the reactive electrophile NAPQI (slide 51; T@31900-32247).'],
 ['Alcohol inhibits CYP2E1, so acetaminophen lingers and is cleared slowly','Regular alcohol use raises, not lowers, CYP2E1 activity, and the problem is more NAPQI, not slower clearance of the parent drug (slide 51; T@32158-32247).'],
 ['Alcohol raises glutathione stores, which trap NAPQI','Alcohol does not raise glutathione; more glutathione would lower the risk, and the toxicity comes from NAPQI outrunning the glutathione supply (slide 51; T@32317-32800).'],
 ['Alcohol blocks glucuronidation, forcing acetaminophen through sulfation','The shift in an overdose is toward CYP2E1 and NAPQI, not from glucuronidation to sulfation (slide 51; T@31900-32247).']],
 'At a normal dose acetaminophen leaves as glucuronides and sulfates. In an overdose, and with alcohol inducing CYP2E1, more is oxidized to NAPQI; once glutathione is used up, NAPQI binds hepatic proteins and liver injury follows (slide 51; T@31900-32700).',
 'slide 51; T@32247 12/01'),

// ---- loratadine first-pass metabolism (slide 18; 2025 recording) ----
Object.assign(mk('KN-006','ka-g2','tri','chem',['hard','chem'],'kn-loratadine-decarboethoxylation',
 'Loratadine is drawn. First-pass metabolism removes the circled group to give desloratadine, its longer-lived active metabolite. What is this reaction, and which enzymes carry it out?', 2, [
 ['Decarboethoxylation by CYP3A4 and CYP2D6','The carbamate ethyl ester is lost as the molecule is converted to desloratadine by CYP3A4 and CYP2D6 (slide 18; ' + R + ', P03 13:24 to 14:05).'],
 ['N-demethylation by CYP3A4 and CYP2D6','The reaction removes the whole ethyl carbamate group, not an N-methyl, so it is decarboethoxylation, not N-demethylation (slide 18; ' + R + ', P03 13:38 to 13:54).'],
 ['O-glucuronidation by UDP-glucuronosyltransferase','O-glucuronidation is the later phase 2 step on 3-OH-desloratadine; the conversion of loratadine to desloratadine is decarboethoxylation by CYP3A4 and CYP2D6 (slide 18).'],
 ['O-dealkylation by CYP2C9','The enzymes are CYP3A4 and CYP2D6, and the group removed is the ethyl carbamate, which is decarboethoxylation (slide 18; ' + R + ', P03 14:05).']],
 'Loratadine is converted to desloratadine by first-pass metabolism; the reaction, run by CYP3A4 and CYP2D6, is decarboethoxylation, losing the ethyl carbamate group. Desloratadine is a longer-lived active metabolite marketed in its own right (slide 18; ' + R + ', P03 13:00 to 14:05).',
 'slide 18; ' + R + ', P03 13:24'), {img:'sk4a-loratadine-carb'}),

// ---- acetic versus propionic arylalkanoic acids, by structure (slide 59) ----
mk('KN-007','kb-aaa','count','chem',['hard','chem'],'kn-aaa-oxaprozin-propionic',
 'In the structure shown, locate the carboxylic acid, close off the ring system, and count the carbons in the side chain that bears the COOH. How is this NSAID classified?', 0, [
 ['A propionic acid: the side chain holding the COOH has three carbons','The side chain is CH2-CH2-COOH, three carbons, which marks a propionic acid (slide 59; T@44555-45500).'],
 ['An acetic acid: the side chain holding the COOH has two carbons','An acetic acid side chain is two carbons (CH2-COOH); this one has three, so it is a propionic acid (slide 59; T@44224).'],
 ['A salicylate: a COOH ortho to a phenol on the ring','There is no phenol ortho to the COOH here; the classification turns on counting the three side-chain carbons, a propionic acid (slide 57 versus 59).'],
 ['A fenamate: an anthranilic acid with an NH between two rings','There is no anthranilic-acid NH linker; this is an arylalkanoic acid, and the three-carbon side chain makes it propionic (slide 59).']],
 'The arylalkanoic acids split into acetic acids (two carbons in the side chain that holds the COOH) and propionic acids (three carbons). Here the side chain is three carbons, so it is a propionic acid (slide 59; T@43100-45500).',
 'slide 59; T@44555 12/01', {fg:'oxaprozin'}),

mk('KN-008','kb-aaa','count','chem',['hard','chem'],'kn-aaa-indomethacin-acetic',
 'In the structure shown, locate the carboxylic acid, close off the ring system, and count the carbons in the side chain that bears the COOH. How is this NSAID classified?', 2, [
 ['An acetic acid: the side chain holding the COOH has two carbons','The side chain is CH2-COOH, two carbons, which marks an acetic acid (slide 59; T@43100-44330).'],
 ['A propionic acid: the side chain holding the COOH has three carbons','A propionic acid side chain is three carbons; this one is two (CH2-COOH), so it is an acetic acid (slide 59; T@44555).'],
 ['A salicylate: a COOH on a ring that also carries an ortho phenol','The COOH sits on a short side chain, not directly on a ring with an ortho phenol; counting the two side-chain carbons gives an acetic acid (slide 57 versus 59).'],
 ['An enolic acid (oxicam): an acidic enol rather than a carboxylic acid','The acidic group here is a carboxylic acid on a two-carbon side chain, which is an acetic acid, not an enol (slide 59).']],
 'Closing off the ring system leaves a CH2-COOH side chain, two carbons, so this arylalkanoic acid is an acetic acid (slide 59; T@43100-44330).',
 'slide 59; T@44224 12/01', {fg:'indomethacin'}),

mk('KN-009','kb-aaa','count','chem',['hard','chem'],'kn-aaa-ketoprofen-propionic',
 'In the structure shown, locate the carboxylic acid, close off the ring system, and count the carbons in the side chain that bears the COOH. How is this NSAID classified?', 1, [
 ['A propionic acid: the side chain holding the COOH has three carbons','The side chain is CH(CH3)-COOH, three carbons counting the methyl, which marks a propionic acid (slide 59; T@43100-45560).'],
 ['An acetic acid: the side chain holding the COOH has two carbons','An acetic acid side chain is two carbons; this one is three (the methyl branch plus the acid carbon), so it is a propionic acid (slide 59; T@45435).'],
 ['A salicylate: a COOH directly on a ring bearing an ortho phenol','The COOH sits on a branched side chain, not on a ring with an ortho phenol; three side-chain carbons make it propionic (slide 57 versus 59).'],
 ['A fenamate: an anthranilic acid joined through an NH','There is no anthranilic-acid NH; the three-carbon side chain marks a propionic acid (slide 59).']],
 'The side chain here is CH(CH3)-COOH; counting the methyl branch and the acid carbon gives three carbons, so this arylalkanoic acid is a propionic acid (slide 59; T@43100-45560).',
 'slide 59; T@44555 12/01', {fg:'ketoprofen'}),

mk('KN-010','kb-aaa','count','chem',['hard','chem'],'kn-aaa-diclofenac-acetic',
 'In the structure shown, locate the carboxylic acid, close off the ring system, and count the carbons in the side chain that bears the COOH. How is this NSAID classified?', 3, [
 ['An acetic acid: the side chain holding the COOH has two carbons','The side chain is CH2-COOH, two carbons, which marks an acetic acid (slide 59; T@43100-44330).'],
 ['A propionic acid: the side chain holding the COOH has three carbons','A propionic acid side chain is three carbons; this one is two (CH2-COOH), so it is an acetic acid (slide 59; T@44555).'],
 ['A salicylate: a COOH ortho to a phenol on one ring','There is no ortho phenol beside the acid; the two-carbon side chain makes it an acetic acid (slide 57 versus 59).'],
 ['A para-aminophenol, like acetaminophen: an NH on an aromatic ring','The NH here is a diarylamine joining two rings, not the acetamide on a para-phenol of acetaminophen; the two-carbon side chain holding the COOH makes it an acetic acid (slides 50, 59; T@44224).']],
 'Closing off the ring system leaves a CH2-COOH side chain, two carbons, so this arylalkanoic acid is an acetic acid, whatever the ring system looks like (slide 59; T@43100-44330).',
 'slide 59; T@44224 12/01', {fg:'diclofenac'}),

// ---- aspirin glycine conjugation (slide 56) ----
mk('KN-011','kb-sal','met','mech',['hard','reasoning'],'kn-aspirin-acylcoa-synthetase',
 'In the major route of aspirin metabolism, salicylic acid is conjugated with glycine to form salicyluric acid. Which enzyme first activates the acid for this conjugation?', 0, [
 ['Acyl-CoA synthetase','The glycine conjugation runs through an acyl-CoA synthetase that activates the acid before glycine is added, the route that carries about 75% of the metabolism (slide 56; T@40800-41306).'],
 ['UDP-glucuronosyltransferase','Glucuronidation is the minor route (about 15%); the major glycine route is activated by an acyl-CoA synthetase (slide 56; T@40800).'],
 ['Sulfotransferase','Sulfation is not the major salicylic acid route; the glycine conjugation to salicyluric acid runs through an acyl-CoA synthetase (slide 56; T@40976).'],
 ['Esterase','An esterase hydrolyzes aspirin to salicylic acid; it does not activate the acid for glycine conjugation, which an acyl-CoA synthetase does (slide 56; T@40976).']],
 'Aspirin is hydrolyzed to salicylic acid; its major route (about 75%) is amino-acid conjugation with glycine to salicyluric acid, which an acyl-CoA synthetase activates. Glucuronides are the minor route (slide 56; T@40800-41306).',
 'slide 56; T@40976 12/01'),

);
})();
