import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getFileByPath } from '../data/files.js';

/**
 * Hook personalizzato per collegare i file della sidebar agli URL del browser
 * usando react-router-dom (useLocation e useNavigate).
 */
export function useRoute() {
  // Legge automaticamente l'URL corrente e si aggiorna anche con Indietro/Avanti del browser
  const location = useLocation();
  const navigate = useNavigate();

  // Traduce il percorso dell'URL nel file corrispondente (fallback su README.md)
  const activeFile = getFileByPath(location.pathname);

  // Aggiorna il titolo della scheda del browser ogni volta che cambia il file attivo
  useEffect(() => {
    document.title = `${activeFile.name} — Stefano Sorrenti`;
  }, [activeFile]);

  // Cambia l'URL del browser quando l'utente clicca un file nella sidebar o un tab,
  // evitando navigazioni duplicate se siamo già su quel percorso
  function navigateToFile(file) {
    if (file && location.pathname !== file.path) {
      navigate(file.path);
    }
  }

  return { activeFile, navigateToFile };
}
