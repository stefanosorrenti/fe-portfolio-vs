/**
 * Configurazione centrale dell'albero file nella sidebar e degli URL associati.
 * Per aggiungere, rinominare o riordinare un file in sidebar, modifica questo elenco:
 * sidebar, tab, breadcrumb e routing si aggiorneranno di conseguenza.
 *
 * Campi di ogni voce:
 * - id: identificativo univoco usato internamente da tab e stato attivo
 * - name: nome mostrato nella sidebar, nei tab e nel breadcrumb
 * - path: URL associato nel browser
 * - folder: eventuale cartella padre (es. 'projects'), oppure null se è nella root
 * - language: etichetta mostrata nella status bar in basso a destra
 * - extension: estensione usata per scegliere il formato della vista codice
 * - hasCodeView: true se ha il pulsante "</> Codice", false per file binari come cv.pdf
 * - projectSlug: collegamento al progetto corrispondente in src/data/projects.js
 */

export const DEFAULT_FILE_ID = 'readme';

export const PORTFOLIO_FILES = [
  {
    id: 'readme',
    name: 'README.md',
    path: '/',
    folder: null,
    language: 'Markdown',
    extension: 'md',
    hasCodeView: true,
  },
  {
    id: 'chi-sono',
    name: 'chi-sono.md',
    path: '/chi-sono',
    folder: null,
    language: 'Markdown',
    extension: 'md',
    hasCodeView: true,
  },
  {
    id: 'skills',
    name: 'skills.json',
    path: '/skills',
    folder: null,
    language: 'JSON',
    extension: 'json',
    hasCodeView: true,
  },
  {
    id: 'percorso',
    name: 'percorso.js',
    path: '/percorso',
    folder: null,
    language: 'JavaScript',
    extension: 'js',
    hasCodeView: true,
  },
  {
    id: 'project-boolcomics',
    name: 'boolcomics.js',
    path: '/projects/boolcomics',
    folder: 'projects',
    language: 'JavaScript',
    extension: 'js',
    hasCodeView: true,
    projectSlug: 'boolcomics',
  },
  {
    id: 'project-filo',
    name: 'filo.py',
    path: '/projects/filo',
    folder: 'projects',
    language: 'Python',
    extension: 'py',
    hasCodeView: true,
    projectSlug: 'filo',
  },
  {
    id: 'project-il-mio-tatu',
    name: 'il-mio-tatu.php',
    path: '/projects/il-mio-tatu',
    folder: 'projects',
    language: 'PHP',
    extension: 'php',
    hasCodeView: true,
    projectSlug: 'il-mio-tatu',
  },
  {
    id: 'project-portfolio',
    name: 'portfolio.jsx',
    path: '/projects/portfolio',
    folder: 'projects',
    language: 'JavaScript React',
    extension: 'jsx',
    hasCodeView: true,
    projectSlug: 'portfolio',
  },
  {
    id: 'contatti',
    name: 'contatti.html',
    path: '/contatti',
    folder: null,
    language: 'HTML',
    extension: 'html',
    hasCodeView: true,
  },
  {
    id: 'cv',
    name: 'cv.pdf',
    path: '/cv',
    folder: null,
    language: 'PDF',
    extension: 'pdf',
    hasCodeView: false,
  },
];

// Cerca un file tramite il suo id univoco; restituisce null se non esiste
export function getFileById(id) {
  return PORTFOLIO_FILES.find((file) => file.id === id) || null;
}

/**
 * Traduce l'URL del browser (pathname) nel file corrispondente.
 * - Se l'URL ha uno o più '/' finali (es. '/chi-sono/'), li rimuove con la regex /\/+$/
 *   così corrisponde comunque a '/chi-sono'.
 * - Se l'URL non corrisponde a nessun file, fa fallback su README.md (DEFAULT_FILE_ID).
 */
export function getFileByPath(pathname) {
  const normalized =
    pathname && pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
  return (
    PORTFOLIO_FILES.find((file) => file.path === normalized) ||
    getFileById(DEFAULT_FILE_ID)
  );
}
