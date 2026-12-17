# Handwritten RFC Evidence Atlas

Search original page-by-page reading notes, filter by section or legibility, select evidence and export a Markdown reading worksheet with source-page links and personal observations. Include every page and both diagrams.

[Open the utility](https://sreenivas-sadhu-prabhakara.github.io/rfc-0008-evidence-atlas/) · [Source repository](https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0008-evidence-atlas) · [Official RFC 8](https://www.rfc-editor.org/rfc/rfc8.pdf)

## Community benefit

Find the useful ideas in a difficult historical scan while keeping readable evidence separate from uncertain details. Intended audience: Internet-history readers, teachers, archivists and anyone evaluating imperfect scans.

## Run and test

Serve this directory with `python3 -m http.server 8000`, then open http://localhost:8000.
Use Node 22 or later to run `node --test`. No install or build step is needed.
The site has no runtime dependencies, tracking, storage, external scripts or fonts.
Inputs stay in this tab; reload resets state. All interactive features work offline after the modules load. This is not an offline-reload cache. External source links still require connectivity.

## Evidence and interpretation

All PDF pages 1–12; contents p. 3; I-1 pp. 4–5; I-2 p. 5; II-1 p. 6; II-2/3 p. 7; III pp. 8–10; architecture diagram p. 11 and Fig. 1 message diagram p. 12.

Embed only original concise summaries and explicit uncertainties, not unreliable OCR as authoritative text. Page links target official PDF #page=N and need a network or separately saved PDF; summaries, search and export work offline once loaded. Labels distinguish readable anchors from partial pages, not protocol correctness. Selection survives filtering; deterministic page order; Markdown exports clearly identify personal notes, escape markup and link to source/hash. No claim of recovering unreadable text or implementing missing specifications.

These original summaries are an archive aid, not authoritative replacement text. Faded handwriting and clipped edges, especially on pages 4, 6 and 8–10, prevent complete recovery. The embedded text layer is unreliable even though the extraction manifest reports no OCR fallback pages. We do not reconstruct checksum arithmetic, DEL syntax, collision handling or binary encoding. Official metadata reports zero pages; the actual downloaded PDF has 12, all reviewed. No scans are bundled; source links open the official PDF. The original PDF hash is recorded in the README and research plan.

Official status is **UNKNOWN**, not HISTORIC. This is a historical proposal, not a current Internet standard. Official [metadata](https://www.rfc-editor.org/rfc/rfc8.json) lists no formal updating or obsoleting RFCs. [Errata search](https://www.rfc-editor.org/errata_search.php?rfc=8) reported no matching records at review (2026-12-17 23:33:10 UTC); that does not certify an error-free source. [Status page](https://www.rfc-editor.org/info/rfc8).

Source format: pdf. Original source SHA-256: `bf4ccc7e2752e729e2fa3f701e0db8e3a82fb8a279fb6943d064e3b718b4a735`.
The complete transcript and all **12 of 12 PDF page images** were reviewed, including both diagrams. Official metadata page_count=0 is not the actual PDF page count. The hash above is of the original downloaded PDF.

## Try it

Choose “Compare the diagrams.” Page 11 shows software responsibilities; page 12 shows a message layout. Select both and write one observation and one unanswered question. Export the worksheet. Does seeing two 16-bit columns establish byte order or a complete encoding? It does not.

## Publishing and contributing

Prepared for the deterministic daily runner, which runs tests and handles repository creation and GitHub Pages publication. This utility has not been published by the build agent. Pages serves the repository root; all runtime assets use relative paths. `.nojekyll` disables Jekyll. `ci/test.yml` is an inactive optional Actions template, kept outside `.github/workflows` for the configured credential.

Report issues with an RFC section/page and a reproducible example. [PROMOTION.md](PROMOTION.md) contains prepared sharing copy; no messages are sent automatically. Original code and reading notes are MIT licensed; referenced RFCs retain their own notices. Independent of the RFC Editor and IETF.
