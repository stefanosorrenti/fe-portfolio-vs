import { FileText, FileJson, FileCode2, FileType } from 'lucide-react';

// Mappa tra estensione del file e colore coerente con il tema scuro stile VS Code
const EXTENSION_COLORS = {
  md: 'text-vscode-keyword',
  json: 'text-yellow-400',
  js: 'text-yellow-300',
  py: 'text-sky-400',
  php: 'text-indigo-400',
  jsx: 'text-cyan-400',
  html: 'text-orange-400',
  pdf: 'text-rose-400',
};

/**
 * Mostra l'icona del file colorata in base alla sua estensione.
 * Tutte le icone sono decorative (aria-hidden="true") perché accanto c'è sempre il nome file.
 */
export default function FileIcon({ extension, className = 'w-4 h-4 shrink-0' }) {
  const colorClass = EXTENSION_COLORS[extension] || 'text-vscode-muted';
  const combinedClass = `${className} ${colorClass}`;

  if (extension === 'json') {
    return <FileJson className={combinedClass} aria-hidden="true" />;
  }
  if (extension === 'md') {
    return <FileText className={combinedClass} aria-hidden="true" />;
  }
  if (extension === 'pdf') {
    return <FileType className={combinedClass} aria-hidden="true" />;
  }
  return <FileCode2 className={combinedClass} aria-hidden="true" />;
}
