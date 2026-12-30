import { Link } from 'react-router-dom';
import { Monitor, Server, Database, ArrowRight } from 'lucide-react';
import { skills } from '../data/skills.js';

/**
 * Vista Anteprima di skills.json (/skills).
 * Legge le tecnologie da src/data/skills.js (unica fonte di verità):
 * aggiungendo o togliendo una voce in skills.js si aggiornano insieme
 * questa vista grafica e il file JSON nella vista codice.
 */
export default function SkillsView() {
  // Mappa delle 3 aree tecniche collegate ai rispettivi array di src/data/skills.js
  const categories = [
    { title: 'Frontend', items: skills.frontend, icon: Monitor },
    { title: 'Backend', items: skills.backend, icon: Server },
    { title: 'Database', items: skills.database, icon: Database },
  ];

  return (
    <div className="max-w-3xl mx-auto px-5 py-8 sm:px-10 sm:py-12">
      {/* Intestazione */}
      <header>
        <p className="text-xs font-mono text-vscode-type mb-2">skills.json</p>
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Competenze tecniche
        </h1>
        <p className="text-sm text-vscode-muted mt-1">
          Stack utilizzato nei progetti front-end e full stack.
        </p>
      </header>

      {/* Elenco delle categorie di competenze */}
      <section aria-label="Categorie di competenze" className="space-y-4 mt-8">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <div
              key={category.title}
              className="bg-vscode-sidebar border border-vscode-border rounded-md p-6"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <Icon className="w-4 h-4 text-vscode-keyword shrink-0" aria-hidden="true" />
                <h2 className="text-base font-semibold text-white">
                  {category.title}
                </h2>
              </div>

              <ul className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="px-3 py-1.5 rounded bg-vscode-bg border border-vscode-border text-sm font-mono text-vscode-text"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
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
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-accent text-white text-sm font-medium hover:opacity-90 focus-visible:outline-2 focus-visible:outline-vscode-accent"
        >
          <span>Torna ai progetti</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
