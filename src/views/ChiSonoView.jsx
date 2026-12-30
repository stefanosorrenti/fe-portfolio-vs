import { Link } from 'react-router-dom';
import { Code2, Eye, MapPin, Briefcase, ArrowRight } from 'lucide-react';
import { profile } from '../data/profile.js';

/**
 * Vista Anteprima di chi-sono.md (/chi-sono).
 * Legge tutti i dati da src/data/profile.js (unica fonte di verità):
 * aggiornando profile.js si aggiornano insieme questa pagina e la vista codice Markdown.
 */
export default function ChiSonoView() {
  // Tabella dei 4 riquadri informativi mostrati sotto l'intestazione
  const infoItems = [
    { label: 'Ruolo', value: profile.role, icon: Code2 },
    { label: 'Background', value: profile.previousRole, icon: Eye },
    { label: 'Città', value: profile.location, icon: MapPin },
    { label: 'Disponibilità', value: profile.availability, icon: Briefcase },
  ];

  return (
    <div className="max-w-3xl mx-auto px-5 py-8 sm:px-10 sm:py-12">
      {/* Intestazione */}
      <header>
        <div className="inline-flex items-center px-3 py-1 rounded-full border border-vscode-type/40 bg-vscode-type/10 text-vscode-type text-xs font-mono mb-4">
          {profile.tagline}
        </div>
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Chi sono
        </h1>
        <p className="text-vscode-keyword font-medium mt-1">
          {profile.name} — {profile.role}
        </p>
      </header>

      {/* Griglia 2x2 delle informazioni principali */}
      <section aria-label="Informazioni principali" className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
        {infoItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="bg-vscode-sidebar border border-vscode-border rounded-md p-4 flex items-start gap-3"
            >
              <Icon className="w-4 h-4 text-vscode-type mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-mono text-vscode-muted">{item.label}</p>
                <p className="text-sm text-white mt-0.5">{item.value}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Sezione storia personale */}
      <section
        aria-labelledby="chi-sono-storia"
        className="bg-vscode-sidebar border border-vscode-border rounded-md p-6 mt-8"
      >
        <h2
          id="chi-sono-storia"
          className="text-xs font-semibold uppercase tracking-wider text-vscode-muted mb-4"
        >
          La mia storia
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-vscode-text leading-relaxed">
          {profile.bioParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Collegamenti rapidi alle altre sezioni */}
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
