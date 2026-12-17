import {filterPages, togglePage, exportWorksheet, SOURCE_URL} from './core.mjs';
const $ = id => document.getElementById(id);
let selected = [], visible = [], exported = '';
function invalidateExport() {
  exported = ''; $('export-panel').hidden = true; $('worksheet').value = ''; $('error').textContent = '';
}
function selectionStatus() {
  const hiddenCount = selected.filter(n => !visible.some(page => page.page === n)).length;
  $('selection').textContent = `${selected.length} selected${hiddenCount ? ` · ${hiddenCount} hidden by filters, still included in export` : ''}.`;
}
function render() {
  visible = filterPages($('query').value, $('group').value, $('certainty').value);
  $('status').textContent = `${visible.length} of 12 pages match.${visible.length ? '' : ' Clear a filter or try a different word.'}`;
  $('cards').replaceChildren(...visible.map(page => {
    const article = document.createElement('article'); article.className = 'card';
    const label = document.createElement('label');
    const checkbox = document.createElement('input'); checkbox.type = 'checkbox'; checkbox.checked = selected.includes(page.page);
    checkbox.addEventListener('change', () => { selected = togglePage(selected, page.page); invalidateExport(); selectionStatus(); });
    label.append(checkbox, document.createTextNode(`Page ${page.page} · ${page.section}`));
    const tag = document.createElement('span'); tag.className = 'tag'; tag.textContent = page.certainty === 'partial' ? 'Partial / details uncertain' : 'Readable anchors';
    const note = document.createElement('p'); note.textContent = page.note;
    const link = document.createElement('a'); link.href = `${SOURCE_URL}#page=${page.page}`; link.textContent = `Inspect original PDF page ${page.page}`;
    article.append(label, tag, note, link); return article;
  }));
  selectionStatus();
}
for (const id of ['query', 'group', 'certainty']) $(id).addEventListener(id === 'query' ? 'input' : 'change', render);
$('example').addEventListener('click', () => { $('query').value = ''; $('group').value = 'diagrams'; $('certainty').value = 'all'; render(); });
$('clear-filters').addEventListener('click', () => { $('query').value = ''; $('group').value = 'all'; $('certainty').value = 'all'; render(); });
$('select-visible').addEventListener('click', () => { selected = [...new Set([...selected, ...visible.map(page => page.page)])].sort((a,b) => a-b); invalidateExport(); render(); });
$('clear-selection').addEventListener('click', () => { selected = []; invalidateExport(); render(); });
$('notes').addEventListener('input', invalidateExport);
$('export').addEventListener('click', () => {
  try { exported = exportWorksheet(selected, $('notes').value); $('error').textContent = ''; $('worksheet').value = exported; $('export-panel').hidden = false; $('worksheet').focus(); }
  catch (error) { invalidateExport(); $('error').textContent = error.message; }
});
$('download').addEventListener('click', () => {
  if (!exported) return;
  const url = URL.createObjectURL(new Blob([exported], {type: 'text/markdown;charset=utf-8'}));
  const link = document.createElement('a'); link.href = url; link.download = 'rfc-0008-reading-worksheet.md';
  document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
});
render();
