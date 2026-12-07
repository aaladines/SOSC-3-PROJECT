// Entry point. Runs last; mounts whatever each page has.

// Quick shorthand for getElementById
const $ = (id) => document.getElementById(id);

// Maps container IDs to their corresponding mount functions
const mounts = [
  ["site-header", (el) => mountNavbar(el, document.body.dataset.page)],
  ["site-footer", mountFooter],
  ["audit", mountAudit],
  ["sorter", mountSorter],
  ["quiz", mountQuiz],
  ["tips", mountTips],
  ["reference-list", mountReferences],
  ["law-list", mountLaws],
];

// Mount components only when their target element exists on the page
mounts.forEach(([id, fn]) => { const el = $(id); if (el) fn(el); });

// Hook up any auto-saving note textareas on the page
mountNotes();