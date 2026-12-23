# Batch 2.1 — static audit, 2026-12-23

Base: c3cc4ef1c3187ce93d35271c86770ccd510d4cc9.
Reviewed prior commits 54e55c43c81b9204778ca6472771ba87d8e52313 (sitemap), 4aaa8a051f883d7434dcb82a4f73cac09d5d1ae2 (robots), c3cc4ef1c3187ce93d35271c86770ccd510d4cc9 (tracker). All three add only the stated files.

Inventory: 30 tracked files, 23 HTML. Retrieved 27 files in successful grouped checks (23 HTML, JS, sitemap, robots, tracker). Three other Markdown files listed but not re-read in this batch.

## Static results
- Sitemap: 17 unique URLs, all corresponding repository files exist.
- Literal quoted href/src scan on a, img, script, link, iframe and source tags outside inline scripts: 513 local reference occurrences; zero missing file or checked literal anchor findings. 73 cross-group anchor occurrences not resolved. 164 external/special reference occurrences skipped. This is a regex screening, not HTML conformance validation or a comprehensive asset audit; dynamic URLs, CSS URLs, srcset, unquoted attributes, redirects and network checks remain pending.
- Missing viewport: aiims-test.html, rml-test.html (legacy pages), baott-revision-100.html.
- No robots meta detected in admin.html, student.html, checkout.html.
- Project robots file points to sitemap but is not origin-root robots policy.
- No full HTML/Markdown parser validation or JavaScript execution performed.
- No curriculum or medical completion status changed.

## Corrections
Audit evidence saved only; no production HTML, payment, authentication or records modified. Fixes belong to subsequent steps on this branch.

## Manual tests pending
Live root/project robots and sitemap HTTP responses; navigation and anchors; responsive layouts; image and video loading; browser console; mock timer, scoring and submission; authorized student and checkout workflows using safe test data. No deployment verified; no merge performed.
