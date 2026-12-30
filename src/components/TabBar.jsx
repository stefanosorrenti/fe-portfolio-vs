import { useRef } from 'react';
import { Menu, X, Code2, Eye } from 'lucide-react';
import { getFileById } from '../data/files.js';
import FileIcon from './FileIcon.jsx';

/**
 * Barra superiore dell'area editor:
 * - Su mobile include il pulsante hamburger per aprire il drawer laterale.
 * - Al centro mostra i tab aperti (con navigazione da tastiera ArrowLeft / ArrowRight e chiusura X).
 * - A destra mostra il pulsante per passare tra Anteprima e Vista Codice (nascosto per cv.pdf).
 */
export default function TabBar({
  openTabIds,
  activeFile,
  allTabsClosed,
  viewMode,
  mobileDrawerOpen,
  onOpenMobileDrawer,
  onSelectTab,
  onCloseTab,
  onToggleViewMode,
}) {
  // Riferimenti ai pulsanti tab per spostare il focus con le frecce sinistra/destra
  const tabRefs = useRef([]);

  function handleTabKeyDown(event, index) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    if (openTabIds.length <= 1) return;

    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    // Calcolo circolare dell'indice: dopo l'ultimo tab torna al primo e viceversa
    const nextIndex =
      (index + direction + openTabIds.length) % openTabIds.length;

    const nextFile = getFileById(openTabIds[nextIndex]);
    if (nextFile) {
      onSelectTab(nextFile);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <header className="h-10 shrink-0 bg-vscode-sidebar border-b border-vscode-border flex items-center justify-between select-none">
      {/* Pulsante hamburger visibile solo su mobile */}
      <button
        type="button"
        onClick={onOpenMobileDrawer}
        aria-label="Apri menu file"
        aria-expanded={mobileDrawerOpen}
        className="md:hidden h-10 px-3 flex items-center justify-center text-vscode-text hover:bg-vscode-hover border-r border-vscode-border shrink-0 focus-visible:outline-2 focus-visible:outline-vscode-accent"
      >
        <Menu className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Lista tab scrollabile orizzontalmente */}
      <div
        role="tablist"
        aria-label="File aperti"
        className="flex-1 flex items-center overflow-x-auto h-full min-w-0"
      >
        {openTabIds.map((tabId, index) => {
          const file = getFileById(tabId);
          if (!file) return null;

          const isActive = !allTabsClosed && activeFile?.id === file.id;

          return (
            <div
              key={file.id}
              className={`group flex items-center h-full border-r border-vscode-border shrink-0 border-t-2 ${
                isActive
                  ? 'bg-vscode-bg text-white border-t-vscode-accent'
                  : 'bg-vscode-sidebar text-vscode-muted hover:bg-vscode-hover border-t-transparent'
              }`}
            >
              <button
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectTab(file)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className="h-full pl-3 pr-1.5 flex items-center gap-2 text-xs sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-vscode-accent"
              >
                <FileIcon extension={file.extension} className="w-3.5 h-3.5 shrink-0" />
                <span className="whitespace-nowrap">{file.name}</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onCloseTab(file.id);
                }}
                aria-label={`Chiudi ${file.name}`}
                title={`Chiudi ${file.name}`}
                className={`mr-1.5 p-1 rounded hover:bg-vscode-active focus-visible:outline-2 focus-visible:outline-vscode-accent ${
                  isActive
                    ? 'text-vscode-muted hover:text-white'
                    : 'text-vscode-muted/70 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 hover:text-white'
                }`}
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Pulsante toggle Anteprima / Codice (solo per i file con hasCodeView: true) */}
      {!allTabsClosed && activeFile?.hasCodeView && (
        <div className="px-2 sm:px-3 shrink-0 border-l border-vscode-border h-full flex items-center">
          <button
            type="button"
            onClick={onToggleViewMode}
            aria-pressed={viewMode === 'code'}
            className={`px-2.5 py-1 rounded text-xs font-medium flex items-center gap-1.5 border transition-colors focus-visible:outline-2 focus-visible:outline-vscode-accent ${
              viewMode === 'code'
                ? 'bg-vscode-accent border-vscode-accent text-white'
                : 'bg-vscode-bg border-vscode-border text-vscode-text hover:bg-vscode-hover'
            }`}
          >
            {viewMode === 'code' ? (
              <>
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Anteprima</span>
              </>
            ) : (
              <>
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Codice</span>
              </>
            )}
          </button>
        </div>
      )}
    </header>
  );
}
