import { Link } from 'react-router-dom';
import { FileDown, FileText, ExternalLink, ArrowRight } from 'lucide-react';
import { profile } from '../data/profile.js';

/**
 * Vista Anteprima di cv.pdf (/cv).
 * A differenza degli altri file, cv.pdf è un documento binario e non ha vista codice.
 * Legge da src/data/profile.js: finché cvAvailable è false mostra un segnaposto;
 * quando aggiungerai il file in public/cv.pdf e imposterai cvAvailable: true,
 * mostrerà l'anteprima incorporata (<iframe>) e i pulsanti di download/apertura.
 */
export default function CvView() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-8 sm:px-10 sm:py-12">
      {/* Intestazione */}
      <header>
        <p className="text-xs font-mono text-vscode-type mb-2">cv.pdf</p>
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Curriculum Vitae
        </h1>
        <p className="text-sm text-vscode-muted mt-1">
          {profile.name} — {profile.role}
        </p>

        {/* Barra azioni: pulsanti attivi solo quando il PDF reale è disponibile */}
        <div className="mt-5 flex flex-wrap gap-3">
          {profile.cvAvailable ? (
            <>
              {/* L'attributo HTML download chiede al browser di scaricare il PDF invece di aprirlo */}
              <a
                href={profile.cvFileUrl}
                download
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-accent text-white text-sm font-medium hover:opacity-90 focus-visible:outline-2 focus-visible:outline-vscode-accent"
              >
                <FileDown className="w-4 h-4" aria-hidden="true" />
                <span>Scarica PDF</span>
              </a>

              <a
                href={profile.cvFileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-sidebar border border-vscode-border text-sm text-vscode-text hover:border-vscode-accent focus-visible:outline-2 focus-visible:outline-vscode-accent"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Apri in nuova scheda</span>
              </a>
            </>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-sidebar border border-vscode-border text-sm text-vscode-muted"
            >
              <FileDown className="w-4 h-4" aria-hidden="true" />
              <span>Scarica PDF [DA COMPILARE]</span>
            </span>
          )}
        </div>
      </header>

      {/* Sezione anteprima PDF (<iframe> incorporato se disponibile, altrimenti segnaposto) */}
      <section aria-label="Anteprima del CV" className="mt-8">
        {profile.cvAvailable ? (
          <div className="bg-vscode-sidebar border border-vscode-border rounded-md overflow-hidden">
            <iframe
              src={profile.cvFileUrl}
              title={`Curriculum Vitae di ${profile.name}`}
              className="w-full h-[70vh] min-h-[480px] bg-white"
            />
          </div>
        ) : (
          <div className="bg-vscode-sidebar border border-dashed border-vscode-border rounded-md p-8 text-center">
            <FileText
              className="w-10 h-10 text-vscode-muted mx-auto mb-3"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-white">
              Anteprima PDF non ancora disponibile
            </p>
            <p className="text-xs font-mono text-vscode-muted mt-2">
              [DA COMPILARE] Inserisci il file in public/cv.pdf e imposta cvAvailable: true in src/data/profile.js
            </p>
          </div>
        )}
      </section>

      {/* Collegamenti rapidi */}
      <nav aria-label="Collegamenti correlati" className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/percorso"
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-sidebar border border-vscode-border text-sm text-vscode-text hover:border-vscode-accent focus-visible:outline-2 focus-visible:outline-vscode-accent"
        >
          <span>Vedi percorso.js</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
        <Link
          to="/skills"
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-sidebar border border-vscode-border text-sm text-vscode-text hover:border-vscode-accent focus-visible:outline-2 focus-visible:outline-vscode-accent"
        >
          <span>Vedi skills.json</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
        <Link
          to="/contatti"
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-accent text-white text-sm font-medium hover:opacity-90 focus-visible:outline-2 focus-visible:outline-vscode-accent"
        >
          <span>Contattami</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
