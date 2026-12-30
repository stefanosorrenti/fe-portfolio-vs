import { Link, useParams } from 'react-router-dom';
import {
  ExternalLink,
  Github,
  Image,
  User,
  Layers,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { projects, getProjectBySlug } from '../data/projects.js';

/**
 * Vista Anteprima condivisa da tutti i progetti in projects/* (/projects/:slug).
 * Legge lo slug dall'URL con useParams() e recupera i dati da src/data/projects.js
 * (unica fonte di verità): modificando projects.js si aggiornano insieme
 * questa scheda e la vista codice (.js, .py, .php o .jsx).
 */
export default function ProjectView() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  // Fallback nel caso l'URL punti a uno slug inesistente
  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-8 sm:px-10 sm:py-12">
        <div className="bg-vscode-sidebar border border-vscode-border rounded-md p-6">
          <h1 className="text-2xl font-bold text-white">Progetto non trovato</h1>
          <p className="text-sm text-vscode-muted mt-2">
            Il progetto richiesto non è presente nell&apos;elenco.
          </p>
          <Link
            to="/"
            className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-accent text-white text-sm font-medium hover:opacity-90 focus-visible:outline-2 focus-visible:outline-vscode-accent"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Torna a README.md</span>
          </Link>
        </div>
      </div>
    );
  }

  // Calcola il progetto successivo nell'array (tornando al primo dopo l'ultimo)
  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  let nextIndex = currentIndex + 1;
  if (nextIndex === projects.length) {
    nextIndex = 0;
  }
  const nextProject = projects[nextIndex];

  return (
    <div className="max-w-3xl mx-auto px-5 py-8 sm:px-10 sm:py-12">
      {/* Intestazione progetto */}
      <header>
        <div className="flex items-center justify-between gap-2 mb-2">
          <p className="text-xs font-mono text-vscode-type">
            projects/{project.fileName}
          </p>
          <span className="px-2 py-0.5 rounded bg-vscode-sidebar border border-vscode-border text-xs font-mono text-vscode-type shrink-0">
            {project.language}
          </span>
        </div>

        <h1 className="text-3xl font-bold text-white tracking-tight">
          {project.title}
        </h1>

        <p className="text-sm sm:text-base text-vscode-text leading-relaxed mt-3">
          {project.summary}
        </p>

        {/* Pulsanti esterni: link attivi se valorizzati, altrimenti segnaposto */}
        <div className="mt-5 flex flex-wrap gap-3">
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-accent text-white text-sm font-medium hover:opacity-90 focus-visible:outline-2 focus-visible:outline-vscode-accent"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span>Demo live</span>
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-sidebar border border-vscode-border text-sm text-vscode-muted"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span>Demo live [DA COMPILARE]</span>
            </span>
          )}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-sidebar border border-vscode-border text-sm text-vscode-text hover:border-vscode-accent focus-visible:outline-2 focus-visible:outline-vscode-accent"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>Repository GitHub</span>
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-sidebar border border-vscode-border text-sm text-vscode-muted"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>GitHub [DA COMPILARE]</span>
            </span>
          )}
        </div>
      </header>

      {/* Sezione screenshot (oppure riquadro segnaposto finché non è disponibile) */}
      <section aria-label="Anteprima del progetto" className="mt-8">
        {project.screenshot ? (
          <figure className="bg-vscode-sidebar border border-vscode-border rounded-md overflow-hidden">
            <img
              src={project.screenshot}
              alt={`Screenshot di ${project.title}`}
              className="w-full h-auto block"
            />
          </figure>
        ) : (
          <div className="bg-vscode-sidebar border border-dashed border-vscode-border rounded-md p-8 text-center">
            <Image
              className="w-8 h-8 text-vscode-muted mx-auto mb-2"
              aria-hidden="true"
            />
            <p className="text-xs font-mono text-vscode-muted">
              Screenshot [DA COMPILARE]
            </p>
          </div>
        )}
      </section>

      {/* Sezione dettagli: ruolo ricoperto e tecnologie usate */}
      <section aria-label="Dettagli del progetto" className="space-y-4 mt-8">
        <div className="bg-vscode-sidebar border border-vscode-border rounded-md p-6">
          <div className="flex items-center gap-2.5 mb-3">
            <User className="w-4 h-4 text-vscode-keyword shrink-0" aria-hidden="true" />
            <h2 className="text-base font-semibold text-white">Il mio ruolo</h2>
          </div>
          <p className="text-sm sm:text-base text-vscode-text leading-relaxed">
            {project.role}
          </p>
        </div>

        <div className="bg-vscode-sidebar border border-vscode-border rounded-md p-6">
          <div className="flex items-center gap-2.5 mb-4">
            <Layers className="w-4 h-4 text-vscode-keyword shrink-0" aria-hidden="true" />
            <h2 className="text-base font-semibold text-white">
              Tecnologie usate
            </h2>
          </div>
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((tech, index) => (
              <li
                key={`${tech}-${index}`}
                className="px-3 py-1.5 rounded bg-vscode-bg border border-vscode-border text-sm font-mono text-vscode-text"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Navigazione tra i progetti */}
      <nav
        aria-label="Navigazione progetti"
        className="mt-8 pt-6 border-t border-vscode-border flex flex-wrap items-center justify-between gap-3"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-sidebar border border-vscode-border text-sm text-vscode-text hover:border-vscode-accent focus-visible:outline-2 focus-visible:outline-vscode-accent"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Tutti i progetti</span>
        </Link>

        <Link
          to={`/projects/${nextProject.slug}`}
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-sidebar border border-vscode-border text-sm text-vscode-text hover:border-vscode-accent focus-visible:outline-2 focus-visible:outline-vscode-accent"
        >
          <span>Prossimo: {nextProject.title}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
