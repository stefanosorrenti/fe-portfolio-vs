/**
 * Status Bar sottile in fondo all'editor:
 * - A sinistra mostra il filo conduttore ("From optics to code") e la modalità corrente.
 * - A destra mostra il linguaggio del file attivo e la codifica UTF-8.
 */
export default function StatusBar({ activeFile, allTabsClosed, viewMode }) {
  const modeLabel =
    allTabsClosed || !activeFile
      ? 'Nessun file aperto'
      : viewMode === 'code' && activeFile.hasCodeView
        ? 'Codice'
        : 'Anteprima';

  return (
    <footer className="h-6 shrink-0 bg-vscode-accent text-white text-xs px-3 flex items-center justify-between select-none">
      <div className="flex items-center gap-2 truncate">
        <span className="font-medium">From optics to code</span>
        <span aria-hidden="true" className="opacity-70">
          ·
        </span>
        <span className="opacity-90">{modeLabel}</span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span>
          {allTabsClosed || !activeFile ? 'Pronto' : activeFile.language}
        </span>
        <span aria-hidden="true" className="opacity-70">
          ·
        </span>
        <span>UTF-8</span>
      </div>
    </footer>
  );
}
