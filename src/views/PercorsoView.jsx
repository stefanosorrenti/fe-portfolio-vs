import { Link } from 'react-router-dom';
import { Calendar, Building2, ArrowRight } from 'lucide-react';
import { journey } from '../data/journey.js';
import { profile } from '../data/profile.js';

/**
 * Vista Anteprima di percorso.js (/percorso).
 * Legge le tappe da src/data/journey.js (unica fonte di verità):
 * aggiungendo o modificando una voce in journey.js si aggiornano insieme
 * questa timeline visuale e la vista codice JavaScript.
 */
export default function PercorsoView() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-8 sm:px-10 sm:py-12">
      {/* Intestazione */}
      <header>
        <p className="text-xs font-mono text-vscode-type mb-2">percorso.js</p>
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Percorso
        </h1>
        <p className="text-sm text-vscode-muted mt-1">
          {profile.tagline} — Tappe formative e lavorative.
        </p>
      </header>

      {/* Timeline verticale delle tappe formative e lavorative */}
      <section aria-label="Timeline del percorso" className="mt-8">
        <ol className="relative border-l border-vscode-border ml-3 space-y-6">
          {journey.map((step, index) => (
            // Usiamo titolo + indice come chiave perché i segnaposto iniziali condividono period e organization
            <li key={`${step.title}-${index}`} className="pl-6 relative">
              {/* Pallino sulla linea verticale della timeline */}
              <span
                className="absolute -left-[5px] top-6 w-2.5 h-2.5 rounded-full bg-vscode-accent ring-4 ring-vscode-bg"
                aria-hidden="true"
              />

              <article className="bg-vscode-sidebar border border-vscode-border rounded-md p-6">
                {/* Periodo della tappa */}
                <p className="inline-flex items-center gap-1.5 text-xs font-mono text-vscode-type mb-2">
                  <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{step.period}</span>
                </p>

                {/* Titolo della tappa */}
                <h2 className="text-lg font-semibold text-white">
                  {step.title}
                </h2>

                {/* Azienda o ente di riferimento */}
                <p className="inline-flex items-center gap-1.5 text-sm text-vscode-keyword mt-1">
                  <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{step.organization}</span>
                </p>

                {/* Descrizione della tappa */}
                <p className="text-sm sm:text-base text-vscode-text leading-relaxed mt-3">
                  {step.description}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </section>

      {/* Collegamenti rapidi alle altre sezioni tramite React Router */}
      <nav aria-label="Collegamenti correlati" className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/cv"
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-sidebar border border-vscode-border text-sm text-vscode-text hover:border-vscode-accent focus-visible:outline-2 focus-visible:outline-vscode-accent"
        >
          <span>Vedi cv.pdf</span>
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
