# Website audit tracker — 2026-12-23

Baseline: 840564f0d06d2f5f8978e07957abff7fd36d87f9.
Scope: all programmes, not only imaging and BAOTT.

## Batch 1 — repository inventory and SEO
- Retrieved all 27 baseline files (23 HTML, 3 Markdown, 1 JS); structural inspection only, not full medical review.
- BMRIT: 19 chapter headings; DMRIT: 15. Neither count certifies textbook depth.
- Existing AUDIT.md contains candidate curriculum references; independent source verification and unit crosswalk pending.
- Added sitemap.xml (17 public educational URLs) in 54e55c43c81b9204778ca6472771ba87d8e52313.
- Added robots.txt in 4aaa8a051f883d7434dcb82a4f73cac09d5d1ae2. Project-site robots.txt is not a substitute for origin-root robots.txt.
- Excluded admin, checkout, student portal and legacy redirect pages from sitemap; this does not prevent indexing or enforce access control.
- No authentication, payment, student records or test logic changed.
- Live deployment and browser testing pending.

## Course work queue
| Area | Current evidence | Next gate |
|---|---|---|
| OT and anaesthesia | Dedicated BAOTT curriculum, chapters, revision and cases | Verify degree and diploma separately; chapter-level review |
| BMRIT | 19 headings | Verify semester/unit mapping and depth |
| DMRIT | 15 headings | Verify diploma mapping and depth |
| Laboratory science | Dedicated overview | Separate DMLT and BMLS chapters |
| Nursing | Semester notes and subject pages | Verify applicable INC curriculum |
| Physiotherapy, dialysis, emergency, cardiac, respiratory, optometry, radiotherapy, nuclear medicine | Catalogue or shared hub | Verify award and curriculum; build dedicated modules |
| All remaining catalogue entries | Existing AUDIT.md | Verify each award, draft status, units and clinical requirements |

## Acceptance gates
Record official document title, edition, page, unit, approval status, awarding authority, and review date. Distinguish foundation notes from textbook chapters. Review medical facts, original diagrams and attribution, supervised practicals, MCQs and explanations. Test internal anchors, JavaScript, mobile layouts, accessibility and exam scoring. Preserve protected functionality and private data. Never claim deployment without live verification.

## Verified totals for this batch
27 files retrieved; 23 HTML pages structurally inspected; 17 sitemap URLs; 2 SEO files added. Zero newly certified semesters, textbook chapters, medical corrections, diagrams or MCQs. Broken-link repair and browser testing not yet performed. Curriculum references in AUDIT.md remain candidate sources, not independently verified in this batch.
