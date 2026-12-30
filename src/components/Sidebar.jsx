import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  Folder,
  FolderOpen,
  X,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PORTFOLIO_FILES } from '../data/files.js';
import { contacts } from '../data/contacts.js';
import FileIcon from './FileIcon.jsx';

/**
 * Raggruppa l'elenco lineare PORTFOLIO_FILES preservando l'ordine originale:
 * inserisce la cartella 'projects' esattamente nel punto in cui compaiono i suoi file.
 */
function buildSidebarItems() {
  const items = [];
  let projectsAdded = false;
  const projectFiles = PORTFOLIO_FILES.filter((f) => f.folder === 'projects');

  for (const file of PORTFOLIO_FILES) {
    if (file.folder === 'projects') {
      if (!projectsAdded) {
        items.push({ type: 'folder', name: 'projects', files: projectFiles });
        projectsAdded = true;
      }
    } else {
      items.push({ type: 'file', file });
    }
  }


  return items;

  /* Il console log di items sara uguale a: [{ type: 'folder', name: 'projects', files: [...] }, { type: 'file', file: {...} }] */
}

const SIDEBAR_ITEMS = buildSidebarItems();

/**
 * Sidebar Explorer:
 * - Su desktop è un pannello laterale fisso apribile/chiudibile dall'Activity Bar.
 * - Su mobile diventa un drawer a scomparsa con overlay scuro e chiusura con tasto Esc.
 */
export default function Sidebar({
  activeFileId,
  hasActiveTab,
  desktopOpen,
  mobileOpen,
  onCloseMobile,
  onSelectFile,
}) {
  // La cartella projects/ parte aperta di default come da specifica
  const [projectsOpen, setProjectsOpen] = useState(true);

  // Permette di chiudere il drawer mobile premendo il tasto Escape da tastiera
  useEffect(() => {
    if (!mobileOpen) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onCloseMobile();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onCloseMobile]);

  function handleFileClick(file) {
    onSelectFile(file);
    // Su mobile chiudiamo automaticamente il drawer dopo aver scelto un file
    if (mobileOpen) {
      onCloseMobile();
    }
  }

  // Contenuto condiviso tra la sidebar desktop e il drawer mobile (niente codice duplicato)
  const treeContent = (
    <div className="flex flex-col h-full bg-vscode-sidebar text-vscode-text select-none">
      {/* Intestazione Explorer */}
      <div className="h-10 px-4 flex items-center justify-between border-b border-vscode-border shrink-0">
        <span className="text-[11px] font-semibold tracking-wider text-vscode-muted uppercase">
          Explorer
        </span>
        {mobileOpen && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Chiudi menu file"
            className="md:hidden p-1 rounded text-vscode-muted hover:text-white hover:bg-vscode-hover focus-visible:outline-2 focus-visible:outline-vscode-accent"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Cartella root STEFANO-SORRENTI */}
      <div className="px-3 py-2 text-xs font-bold tracking-wide text-vscode-text flex items-center gap-1.5 border-b border-vscode-border/60">
        <ChevronDown className="w-3.5 h-3.5 text-vscode-muted shrink-0" aria-hidden="true" />
        <span className="truncate">STEFANO-SORRENTI</span>
      </div>

      {/* Albero file */}
      <nav aria-label="Albero file del portfolio" className="flex-1 overflow-y-auto py-1">
        {SIDEBAR_ITEMS.map((item) => {
          if (item.type === 'folder') {
            return (
              <div key={item.name}>
                <button
                  type="button"
                  onClick={() => setProjectsOpen((prev) => !prev)}
                  aria-expanded={projectsOpen}
                  className="w-full px-3 py-1.5 text-sm flex items-center gap-1.5 text-vscode-text hover:bg-vscode-hover focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-vscode-accent"
                >
                  {projectsOpen ? (
                    <>
                      <ChevronDown className="w-3.5 h-3.5 text-vscode-muted shrink-0" aria-hidden="true" />
                      <FolderOpen className="w-4 h-4 text-vscode-keyword shrink-0" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <ChevronRight className="w-3.5 h-3.5 text-vscode-muted shrink-0" aria-hidden="true" />
                      <Folder className="w-4 h-4 text-vscode-keyword shrink-0" aria-hidden="true" />
                    </>
                  )}
                  <span className="truncate">{item.name}</span>
                </button>

                {projectsOpen && (
                  <div className="flex flex-col">
                    {item.files.map((file) => {
                      const isActive = hasActiveTab && file.id === activeFileId;
                      return (
                        <button
                          key={file.id}
                          type="button"
                          onClick={() => handleFileClick(file)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`w-full pl-8 pr-3 py-1.5 text-sm flex items-center gap-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-vscode-accent ${
                            isActive
                              ? 'bg-vscode-active text-white font-medium'
                              : 'text-vscode-text hover:bg-vscode-hover'
                          }`}
                        >
                          <FileIcon extension={file.extension} />
                          <span className="truncate">{file.name}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          // Se non ci sono tab aprte e il file selezionato è quello attivo, lo evidenziamo con aria-current="page" e uno sfondo diverso
          const isActive = hasActiveTab && item.file.id === activeFileId;

          return (
            <button
              key={item.file.id}
              type="button"
              onClick={() => handleFileClick(item.file)}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full pl-6 pr-3 py-1.5 text-sm flex items-center gap-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-vscode-accent ${
                isActive
                  ? 'bg-vscode-active text-white font-medium'
                  : 'text-vscode-text hover:bg-vscode-hover'
              }`}
            >
              <FileIcon extension={item.file.extension} />
              <span className="truncate">{item.file.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer rapido visibile solo nel drawer mobile (sostituisce l'Activity Bar nascosta) */}
      <div className="md:hidden border-t border-vscode-border px-4 py-2.5 flex items-center justify-around">
        {contacts.githubUrl ? (
          <a
            href={contacts.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Profilo GitHub"
            className="p-2 rounded text-vscode-muted hover:text-white focus-visible:outline-2 focus-visible:outline-vscode-accent"
          >
            <Github className="w-5 h-5" aria-hidden="true" />
          </a>
        ) : (
          <Link
            to="/contatti"
            onClick={onCloseMobile}
            aria-label="GitHub (apri contatti)"
            className="p-2 rounded text-vscode-muted hover:text-white focus-visible:outline-2 focus-visible:outline-vscode-accent"
          >
            <Github className="w-5 h-5" aria-hidden="true" />
          </Link>
        )}

        {contacts.linkedinUrl ? (
          <a
            href={contacts.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Profilo LinkedIn"
            className="p-2 rounded text-vscode-muted hover:text-white focus-visible:outline-2 focus-visible:outline-vscode-accent"
          >
            <Linkedin className="w-5 h-5" aria-hidden="true" />
          </a>
        ) : (
          <Link
            to="/contatti"
            onClick={onCloseMobile}
            aria-label="LinkedIn (apri contatti)"
            className="p-2 rounded text-vscode-muted hover:text-white focus-visible:outline-2 focus-visible:outline-vscode-accent"
          >
            <Linkedin className="w-5 h-5" aria-hidden="true" />
          </Link>
        )}

        <Link
          to="/contatti"
          onClick={onCloseMobile}
          aria-label="Apri contatti.html"
          className="p-2 rounded text-vscode-muted hover:text-white focus-visible:outline-2 focus-visible:outline-vscode-accent"
        >
          <Mail className="w-5 h-5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Pannello fisso su desktop quando desktopOpen è true */}
      {desktopOpen && (
        <aside
          aria-label="Explorer desktop"
          className="hidden md:flex flex-col w-60 shrink-0 border-r border-vscode-border"
        >
          {treeContent}
        </aside>
      )}

      {/* Drawer a scomparsa su mobile quando mobileOpen è true */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden" role="dialog" aria-modal="true" aria-label="Menu file">
          {/* Backdrop cliccabile per chiudere il drawer */}
          <div
            className="fixed inset-0 bg-black/60"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-50 w-72 max-w-[82vw] h-full border-r border-vscode-border shadow-2xl">
            {treeContent}
          </aside>
        </div>
      )}
    </>
  );
}
