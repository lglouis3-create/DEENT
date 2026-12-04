/* q82_sik_ex4_scope.js: Dr. Sikazwe's Exam 4 reading list (his email, pasted by Louis 2026-12-04):
   "New material: Allergy - Inflammation lecture slides 11 - 19; 26 - 30; 34, 35; 38 - 42; 46 - 61.
    Old material: Review previously assigned lecture readings for exam 1 - exam 3".
   Printed slide numbers of f26DEENTACCFlu-FPImc.pdf equal its PDF pages (checked page by page, 2026-12-04).
   The 55 questions below cite only slides outside that list (4-8, 10, 20-23, 25, 31, 33, 36, 37, 45) and are kept
   for practice but off the practice papers (lowYield). Questions that cite at least one listed slide stay on papers.
   KB1-077..081 and KB2-045 (slide 62) were already lowYield. Histamine and first-generation antihistamine content
   stays on papers through Dr. Smith's questions, which rest on her own deck. */
(() => {
const OFF = new Set(['KA1-001', 'KA1-002', 'KA1-003', 'KA1-004', 'KA1-005', 'KA1-006', 'KA1-007', 'KA1-008', 'KA1-009', 'KA1-010', 'KA1-011', 'KA1-014', 'KA1-015', 'KA1-016', 'KA1-021', 'KA1-022', 'KA1-034', 'KA1-035', 'KA1-036', 'KA1-037', 'KA1-038', 'KA1-039', 'KA1-041', 'KA1-042', 'KA1-043', 'KA1-058', 'KA1-059', 'KA1-069', 'KA1-070', 'KA2-001', 'KA2-002', 'KA2-003', 'KA2-015', 'KA2-017', 'KA2-018', 'KA2-019', 'KA2-020', 'KA2-021', 'KA2-033', 'KA2-034', 'KA2-035', 'KA2-036', 'KA2-037', 'KA2-038', 'KA2-042', 'KA2-043', 'KB1-001', 'KB1-007', 'KB1-016', 'KB1-017', 'KB1-023', 'KB1-024', 'KB1-025', 'KB1-027', 'KB1-028']);
for (const q of QUESTIONS) if (OFF.has(q.id)) q.lowYield = true;
})();
