export const SOURCE_URL = 'https://www.rfc-editor.org/rfc/rfc8.pdf';
export const SOURCE_SHA256 = 'bf4ccc7e2752e729e2fa3f701e0db8e3a82fb8a279fb6943d064e3b718b4a735';
export const PAGES = Object.freeze([
  {
    "page": 1,
    "section": "Typed cover",
    "certainty": "readable",
    "group": "front",
    "note": "Title, G. Deloche, UCLA and 5 May 1969 readable. A handwritten partial notation appears at top; no claim of complete specification."
  },
  {
    "page": 2,
    "section": "Handwritten title",
    "certainty": "readable",
    "group": "front",
    "note": "Mostly blank title sheet. Extracted text misses the handwritten heading."
  },
  {
    "page": 3,
    "section": "Contents",
    "certainty": "readable",
    "group": "front",
    "note": "Sections I transmission, II software and III link establishment are visible. Right edge of some entries is faint."
  },
  {
    "page": 4,
    "section": "I-1 Transmission checking",
    "certainty": "partial",
    "group": "transmission",
    "note": "IMP-to-IMP cyclic checking and separate HOST-to-HOST checking discussed. 1152-bit pieces and weighted sums visible; clipped/faded qualifiers prevent a reliable complete algorithm. Do not infer word width, carry or complement conventions."
  },
  {
    "page": 5,
    "section": "I-1 example; I-2 HOST links",
    "certainty": "partial",
    "group": "transmission",
    "note": "Small binary end-around-carry example visible. I-2 describes 32 full-duplex links, link 0 for control, remaining 31 for TTY-like or file transmission; terminal detail near right edge faded."
  },
  {
    "page": 6,
    "section": "II-1 User program / DEL",
    "certainty": "partial",
    "group": "software",
    "note": "Application and local control separation visible, with transfer of local control to another host. DEL paragraph at bottom clipped; cannot reconstruct language or compiler."
  },
  {
    "page": 7,
    "section": "II-2 Network; II-3 Handler",
    "certainty": "partial",
    "group": "software",
    "note": "Network roles include multiplex/distribution, link initiation, heading, checksum, RFNM, handler supervision. Handler manages channel hardware; full-duplex division described. Some right-edge words faint."
  },
  {
    "page": 8,
    "section": "III-1 procedure; III-2 example",
    "certainty": "partial",
    "group": "connections",
    "note": "TTY-like pre-login connection, remote echo, parallel file link accepted by both user programs visible. UCLA/SRI example begins; bottom local-program step clipped."
  },
  {
    "page": 9,
    "section": "III-2 connection example",
    "certainty": "partial",
    "group": "connections",
    "note": "Select open link (example 25), request and acceptance via link 0, simultaneous request discussion and host-identity priority suggestion visible. Edge text and bottom login passage damaged; collision protocol not implemented."
  },
  {
    "page": 10,
    "section": "III-2 login and local control",
    "certainty": "partial",
    "group": "connections",
    "note": "Remote login, request DEL local-control program, compilation and terminal/TTY handoff visible. Several right-edge words and compiler qualifier faint."
  },
  {
    "page": 11,
    "section": "Software architecture diagram",
    "certainty": "readable",
    "group": "diagrams",
    "note": "User application/local-control box, terminal handler path, network program, transmission handler and hardware path inspected. Grid and scan artifacts obscure fine arrow details; no timing or wire semantics inferred."
  },
  {
    "page": 12,
    "section": "Fig. 1 UCLA HOST message",
    "certainty": "partial",
    "group": "diagrams",
    "note": "Heading and marking above checksum and byte-count/text region; two 16-bit columns visible. Does not establish a complete binary encoding, lengths, endianness or checksum algorithm."
  }
].map(page => Object.freeze(page)));

export function filterPages(query = '', group = 'all', certainty = 'all') {
  if (typeof query !== 'string') throw new TypeError('Search must be text.');
  if (!['all', 'front', 'transmission', 'software', 'connections', 'diagrams'].includes(group)) throw new RangeError('Unknown section filter.');
  if (!['all', 'readable', 'partial'].includes(certainty)) throw new RangeError('Unknown legibility filter.');
  const words = query.toLocaleLowerCase('en-US').trim().split(/\s+/).filter(Boolean);
  return PAGES.filter(page => (group === 'all' || page.group === group)
    && (certainty === 'all' || page.certainty === certainty)
    && words.every(word => (page.section + ' ' + page.note + ' ' + page.page).toLocaleLowerCase('en-US').includes(word)));
}

export function togglePage(selected, page) {
  validateSelection(selected);
  if (!Number.isInteger(page) || page < 1 || page > 12) throw new RangeError('Choose a page from 1 to 12.');
  return selected.includes(page) ? selected.filter(n => n !== page) : [...selected, page].sort((a,b) => a-b);
}

function validateSelection(selected) {
  if (!Array.isArray(selected) || selected.some(page => !Number.isInteger(page) || page < 1 || page > 12)
      || new Set(selected).size !== selected.length) throw new RangeError('Selection must contain unique page numbers from 1 to 12.');
}

function quoteNotes(notes) {
  return notes.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/([\\`*_\[\]{}!#|])/g, '\\$1')
    .split(/\r?\n/).map(line => '> ' + line).join('\n');
}

export function exportWorksheet(selected, notes = '') {
  validateSelection(selected);
  if (!selected.length) throw new RangeError('Select at least one page for your worksheet.');
  if (typeof notes !== 'string' || notes.length > 6000) throw new RangeError('Personal notes must be text of at most 6000 characters.');
  const pages = PAGES.filter(page => selected.includes(page.page));
  const lines = [
    '# RFC 8 — reading worksheet', '',
    'Original reader interpretations, not a recovered transcript or protocol specification.',
    'Official status: UNKNOWN (Legacy), not HISTORIC or a current standard.',
    'All 12 scanned pages and the full, garbled extracted transcript were reviewed.',
    'Source PDF: ' + SOURCE_URL, 'Original PDF SHA-256: ' + SOURCE_SHA256,
    'No formal successor listed in official metadata at review; no matching errata found.',
    'Status: https://www.rfc-editor.org/info/rfc8',
    'Errata: https://www.rfc-editor.org/errata_search.php?rfc=8', ''
  ];
  for (const page of pages) {
    lines.push('## PDF page ' + page.page + ' — ' + page.section, '',
      'Reading label: ' + (page.certainty === 'partial' ? 'Partial / details uncertain' : 'Readable anchors; not a guarantee of completeness'),
      '[Inspect original page](' + SOURCE_URL + '#page=' + page.page + ')', '', page.note, '');
  }
  lines.push('## Personal observations — not RFC evidence', '', quoteNotes(notes.trim() || 'No personal observations added.'), '',
    '## Questions to take back to the scan', '',
    '- Which words or diagram labels support this reading?',
    '- Which details remain unknown? Keep them unknown.',
    '- Does this evidence justify the proposed implementation, or only an educational model?', '');
  return lines.join('\n');
}

