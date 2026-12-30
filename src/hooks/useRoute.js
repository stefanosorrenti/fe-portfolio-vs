import { useState, useEffect, useCallback } from 'react';
import { getFileByPath } from '../data/files.js';

/**
 * Hook personalizzato per gestire la navigazione tra i file tramite URL puliti
 * usando la History API nativa del browser (senza librerie esterne di routing).
 */
export function useRoute() {
  // All'avvio legge l'URL corrente del browser e trova il file corrispondente
  const [activeFile, setActiveFile] = useState(() =>
    getFileByPath(window.location.pathname)
  );

  // Ascolta l'evento "popstate", che il browser attiva quando l'utente preme
  // i pulsanti Indietro o Avanti nella barra di navigazione.
  useEffect(() => {
    function handlePopState() {
      setActiveFile(getFileByPath(window.location.pathname));
    }

    window.addEventListener('popstate', handlePopState);
    // Cleanup: rimuove l'ascoltatore quando il componente viene smontato
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Aggiorna il titolo della scheda del browser ogni volta che cambia il file attivo
  useEffect(() => {
    document.title = `${activeFile.name} — Stefano Sorrenti`;
  }, [activeFile]);

  // Apre un file aggiornando lo stato React e aggiungendo l'URL alla cronologia
  // del browser (solo se siamo su un percorso diverso, evitando voci duplicate).
  const navigateToFile = useCallback((file) => {
    if (!file) return;
    setActiveFile(file);
    if (window.location.pathname !== file.path) {
      window.history.pushState({}, '', file.path);
    }
  }, []);

  return { activeFile, navigateToFile };
}
