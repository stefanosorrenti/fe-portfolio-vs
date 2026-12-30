import { ChevronRight } from 'lucide-react';
import FileIcon from './FileIcon.jsx';

/**
 * Barra Breadcrumb compatta subito sotto i tab: mostra il percorso logico del file attivo
 * (es. STEFANO-SORRENTI › projects › boolcomics.js).
 */
export default function Breadcrumb({ activeFile }) {
  if (!activeFile) return null;

  return (
    <nav
      aria-label="Percorso file"
      className="h-7 shrink-0 bg-vscode-bg border-b border-vscode-border px-4 flex items-center gap-1.5 text-xs text-vscode-muted overflow-x-auto whitespace-nowrap"
    >
      <span>STEFANO-SORRENTI</span>
      <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />

      {activeFile.folder && (
        <>
          <span>{activeFile.folder}</span>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </>
      )}

      <span className="inline-flex items-center gap-1.5 text-vscode-text">
        <FileIcon extension={activeFile.extension} className="w-3.5 h-3.5 shrink-0" />
        <span>{activeFile.name}</span>
      </span>
    </nav>
  );
}
