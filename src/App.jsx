import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { DEFAULT_FILE_ID, getFileById } from './data/files.js';
import { useRoute } from './hooks/useRoute.js';
import ActivityBar from './components/ActivityBar.jsx';
import Sidebar from './components/Sidebar.jsx';
import TabBar from './components/TabBar.jsx';
import Breadcrumb from './components/Breadcrumb.jsx';
import CodeView from './components/CodeView.jsx';
import StatusBar from './components/StatusBar.jsx';
import ReadmeView from './views/ReadmeView.jsx';
import ChiSonoView from './views/ChiSonoView.jsx';
import SkillsView from './views/SkillsView.jsx';
import PercorsoView from './views/PercorsoView.jsx';
import ProjectView from './views/ProjectView.jsx';
import CvView from './views/CvView.jsx';
import ContattiView from './views/ContattiView.jsx';

/**
 * Shell principale del portfolio in stile Visual Studio Code (tema scuro classico).
 * Coordina: URL corrente (useRoute), tab aperti, modalità Anteprima/Codice,
 * sidebar desktop, drawer mobile e viste associate alle rotte (<Routes>).
 */
export default function App() {
  const { activeFile, navigateToFile } = useRoute();

  // Elenco degli id dei file attualmente aperti nella barra dei tab
  const [openTabIds, setOpenTabIds] = useState(() => [activeFile.id]);
  const [allTabsClosed, setAllTabsClosed] = useState(false);

  // Modalità di visualizzazione per il pannello corrente: sempre 'preview' all'apertura di un file
  const [viewMode, setViewMode] = useState('preview');

  // Stato della sidebar su desktop e del drawer a scomparsa su mobile
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Ogni volta che cambia il file attivo (tramite <Link>, Sidebar, TabBar o Indietro/Avanti),
  // si assicura che il tab sia aperto, visibile e in modalità Anteprima
  useEffect(() => {
    setAllTabsClosed(false);
    setViewMode('preview');
    setOpenTabIds((prev) =>
      prev.includes(activeFile.id) ? prev : [...prev, activeFile.id]
    );
  }, [activeFile.id]);

  // Aggiorna il titolo della scheda del browser in base al file attualmente aperto
  useEffect(() => {
    if (allTabsClosed || activeFile.id === 'readme') {
      document.title = 'Stefano Sorrenti — From optics to code';
    } else {
      document.title = `${activeFile.name} — Stefano Sorrenti`;
    }
  }, [activeFile.id, activeFile.name, allTabsClosed]);

  // Apre o porta in primo piano un file, gestendo anche il caso in cui tutti i tab erano chiusi
  function handleSelectFile(file) {
    setAllTabsClosed(false);
    setViewMode('preview');
    setOpenTabIds((prev) => (prev.includes(file.id) ? prev : [...prev, file.id]));
    navigateToFile(file);
  }

  // Chiude un tab; se era quello attivo, passa all'ultimo tab rimasto o mostra lo stato vuoto
  function handleCloseTab(fileId) {
    // Crea un nuovo elenco di tab senza quello appena chiuso
    const remaining = openTabIds.filter((id) => id !== fileId);
    setOpenTabIds(remaining);

    // Se non resta nessun tab aperto, mostra la schermata vuota
    if (remaining.length === 0) {
      setAllTabsClosed(true);
      setViewMode('preview');
      return;
    }

    // Se hai chiuso il tab attivo, passa semplicemente all'ultimo tab rimasto
    if (activeFile.id === fileId) {
      const lastTab = getFileById(remaining[remaining.length - 1]);
      if (lastTab) {
        setViewMode('preview');
        navigateToFile(lastTab);
      }
    }
  }

  function handleToggleViewMode() {
    if (!activeFile?.hasCodeView) return;
    setViewMode((prev) => (prev === 'preview' ? 'code' : 'preview'));
  }

  return (
    <div className="h-dvh flex flex-col bg-vscode-bg text-vscode-text overflow-hidden">
      {/* Skip link per utenti da tastiera: visibile solo quando riceve il focus con Tab */}
      <a
        href="#editor-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-3 focus:py-2 focus:rounded focus:bg-vscode-accent focus:text-white focus:text-sm focus:font-medium"
      >
        Salta al contenuto principale
      </a>

      {/* Corpo centrale: Activity Bar + Sidebar/Drawer + Area Editor */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        <ActivityBar
          sidebarOpen={desktopSidebarOpen}
          onToggleSidebar={() => setDesktopSidebarOpen((prev) => !prev)}
        />

        <Sidebar
          activeFileId={activeFile.id}
          hasActiveTab={!allTabsClosed}
          desktopOpen={desktopSidebarOpen}
          mobileOpen={mobileDrawerOpen}
          onCloseMobile={() => setMobileDrawerOpen(false)}
          onSelectFile={handleSelectFile}
        />

        <div className="flex-1 flex flex-col min-w-0">
          <TabBar
            openTabIds={openTabIds}
            activeFile={activeFile}
            allTabsClosed={allTabsClosed}
            viewMode={viewMode}
            mobileDrawerOpen={mobileDrawerOpen}
            onOpenMobileDrawer={() => setMobileDrawerOpen(true)}
            onSelectTab={handleSelectFile}
            onCloseTab={handleCloseTab}
            onToggleViewMode={handleToggleViewMode}
          />

          {!allTabsClosed && <Breadcrumb activeFile={activeFile} />}

          <main
            id="editor-content"
            tabIndex={-1}
            className="flex-1 overflow-y-auto bg-vscode-bg focus:outline-none"
          >
            {allTabsClosed ? (
              <div className="h-full flex flex-col items-center justify-center p-6 text-center">
                <FileText className="w-10 h-10 text-vscode-muted mb-3" aria-hidden="true" />
                <p className="text-sm text-vscode-muted mb-4">
                  Nessun file aperto. Scegli un file dall&apos;Explorer oppure riapri la panoramica.
                </p>
                <button
                  type="button"
                  onClick={() => handleSelectFile(getFileById(DEFAULT_FILE_ID))}
                  className="px-4 py-2 rounded bg-vscode-accent text-white text-sm font-medium hover:opacity-90 focus-visible:outline-2 focus-visible:outline-vscode-accent"
                >
                  Apri README.md
                </button>
              </div>
            ) : viewMode === 'code' && activeFile.hasCodeView ? (
              <CodeView file={activeFile} />
            ) : (
              /* Le rotte reali collegano direttamente ogni URL al suo componente vista */
              <Routes>
                <Route path="/" element={<ReadmeView />} />
                <Route path="/chi-sono" element={<ChiSonoView />} />
                <Route path="/skills" element={<SkillsView />} />
                <Route path="/percorso" element={<PercorsoView />} />
                <Route path="/projects/:slug" element={<ProjectView />} />
                <Route path="/cv" element={<CvView />} />
                <Route path="/contatti" element={<ContattiView />} />
                <Route path="*" element={<ReadmeView />} />
              </Routes>
            )}
          </main>
        </div>
      </div>

      <StatusBar
        activeFile={activeFile}
        allTabsClosed={allTabsClosed}
        viewMode={viewMode}
      />
    </div>
  );
}
