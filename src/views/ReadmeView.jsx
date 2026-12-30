import { Link } from 'react-router-dom';
import { FolderGit2, FileDown, Mail, ArrowRight } from 'lucide-react';
import { profile } from '../data/profile.js';
import { projects } from '../data/projects.js';

/**
 * Vista Anteprima di README.md (la landing page del portfolio).
 * Legge profilo e progetti da src/data/ (unica fonte di verità) e usa i <Link>
 * di react-router-dom per collegare direttamente Progetti, CV e Contatti.
 */
export default function ReadmeView() {
  return (
    <div className="max-w-4xl mx-auto px-5 py-8 sm:px-10 sm:py-12">
      {/* Sezione Hero: identità e pulsanti rapidi */}
      <section aria-labelledby="readme-title">
        <div className="inline-flex items-center px-3 py-1 rounded-full border border-vscode-type/40 bg-vscode-type/10 text-vscode-type text-xs font-mono mb-4">
          {profile.tagline}
        </div>

        <h1
          id="readme-title"
          className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
        >
          {profile.name}
        </h1>

        <p className="text-vscode-keyword text-lg font-medium mt-1">
          {profile.role}
        </p>
        <p className="text-sm text-vscode-muted mt-0.5">
          {profile.previousRole}
        </p>

        <p className="text-sm sm:text-base text-vscode-text mt-4 max-w-2xl leading-relaxed">
          {profile.summary}
        </p>

        {/* Pulsanti rapidi per i recruiter */}
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#progetti"
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-accent text-white text-sm font-medium hover:opacity-90 focus-visible:outline-2 focus-visible:outline-vscode-accent"
          >
            <FolderGit2 className="w-4 h-4" aria-hidden="true" />
            <span>Progetti</span>
          </a>

          <Link
            to="/cv"
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-sidebar border border-vscode-border text-vscode-text text-sm font-medium hover:bg-vscode-hover focus-visible:outline-2 focus-visible:outline-vscode-accent"
          >
            <FileDown className="w-4 h-4" aria-hidden="true" />
            <span>Scarica CV</span>
          </Link>

          <Link
            to="/contatti"
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-sidebar border border-vscode-border text-vscode-text text-sm font-medium hover:bg-vscode-hover focus-visible:outline-2 focus-visible:outline-vscode-accent"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Contatti</span>
          </Link>
        </div>
      </section>

      {/* Sezione Progetti: griglia 2x2 di link veri verso i singoli progetti */}
      <section id="progetti" aria-labelledby="readme-projects-title" className="mt-12">
        <h2
          id="readme-projects-title"
          className="text-xs font-semibold uppercase tracking-wider text-vscode-muted mb-4"
        >
          Progetti
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {projects.map((project) => (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              className="group text-left p-5 rounded-md bg-vscode-sidebar border border-vscode-border hover:border-vscode-accent transition-colors flex flex-col justify-between gap-4 focus-visible:outline-2 focus-visible:outline-vscode-accent"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-white group-hover:text-vscode-keyword transition-colors">
                    {project.title}
                  </h3>
                  <span className="px-2 py-0.5 rounded bg-vscode-bg border border-vscode-border text-xs font-mono text-vscode-type shrink-0">
                    {project.language}
                  </span>
                </div>

                <p className="text-sm text-vscode-muted mt-2 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-vscode-muted pt-2 border-t border-vscode-border/60">
                <span>projects/{project.fileName}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:text-white transition-transform"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
