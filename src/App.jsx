import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Code2, FileText } from 'lucide-react';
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

  // Segnaposto provvisorio per la rotta non ancora implementata nello Step 9
  const placeholderView = (
    <section className="max-w-3xl mx-auto p-6 sm:p-10">
      <div className="bg-vscode-sidebar border border-vscode-border rounded-md p-6">
        <p className="text-xs font-mono text-vscode-type mb-2">
          {activeFile.path}
        </p>
        <h1 className="text-2xl font-bold text-white">{activeFile.name}</h1>
        <p className="text-sm text-vscode-muted mt-3 leading-relaxed">
          Shell VS Code pronta. L&apos;anteprima completa di questo file verrà implementata nel prossimo step (9).
        </p>

        {activeFile.hasCodeView && (
          <button
            type="button"
            onClick={handleToggleViewMode}
            className="mt-5 inline-flex items-center gap-2 px-3.5 py-2 rounded bg-vscode-accent text-white text-xs sm:text-sm font-medium hover:opacity-90 focus-visible:outline-2 focus-visible:outline-vscode-accent"
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
            <span>Vedi Vista Codice</span>
          </button>
        )}
      </div>
    </section>
  );

  return (
    <div className="h-dvh flex flex-col bg-vscode-bg text-vscode-text overflow-hidden">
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

          <main className="flex-1 overflow-y-auto bg-vscode-bg">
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
                <Route path="*" element={placeholderView} />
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
