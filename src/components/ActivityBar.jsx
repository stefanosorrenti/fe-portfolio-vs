import { Files, Github, Linkedin, Mail } from 'lucide-react';
import { contacts } from '../data/contacts.js';

/**
 * Activity Bar verticale sul bordo sinistro (visibile solo su desktop/tablet da md: in su).
 * In alto ospita il toggle per mostrare/nascondere la Sidebar Explorer;
 * in basso offre i collegamenti rapidi a GitHub, LinkedIn e al form Contatti.
 */
export default function ActivityBar({
  sidebarOpen,
  onToggleSidebar,
  onOpenContacts,
}) {
  return (
    <aside
      aria-label="Barra azioni laterale"
      className="hidden md:flex flex-col justify-between w-12 shrink-0 bg-vscode-activity border-r border-vscode-border select-none"
    >
      {/* Pulsante Explorer in alto */}
      <div className="flex flex-col items-center pt-1">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Mostra o nascondi Explorer"
          aria-pressed={sidebarOpen}
          title="Explorer"
          className={`w-12 h-12 flex items-center justify-center border-l-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-vscode-accent ${
            sidebarOpen
              ? 'border-vscode-accent text-white'
              : 'border-transparent text-vscode-muted hover:text-white'
          }`}
        >
          <Files className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Collegamenti rapidi in basso: se l'URL social manca ancora, apre contatti.html invece di un link rotto */}
      <div className="flex flex-col items-center pb-2 gap-1">
        {contacts.githubUrl ? (
          <a
            href={contacts.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Profilo GitHub"
            title="GitHub"
            className="w-10 h-10 flex items-center justify-center rounded text-vscode-muted hover:text-white focus-visible:outline-2 focus-visible:outline-vscode-accent"
          >
            <Github className="w-5 h-5" aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            onClick={onOpenContacts}
            aria-label="GitHub (apri contatti)"
            title="GitHub (vedi contatti)"
            className="w-10 h-10 flex items-center justify-center rounded text-vscode-muted hover:text-white focus-visible:outline-2 focus-visible:outline-vscode-accent"
          >
            <Github className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        {contacts.linkedinUrl ? (
          <a
            href={contacts.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Profilo LinkedIn"
            title="LinkedIn"
            className="w-10 h-10 flex items-center justify-center rounded text-vscode-muted hover:text-white focus-visible:outline-2 focus-visible:outline-vscode-accent"
          >
            <Linkedin className="w-5 h-5" aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            onClick={onOpenContacts}
            aria-label="LinkedIn (apri contatti)"
            title="LinkedIn (vedi contatti)"
            className="w-10 h-10 flex items-center justify-center rounded text-vscode-muted hover:text-white focus-visible:outline-2 focus-visible:outline-vscode-accent"
          >
            <Linkedin className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={onOpenContacts}
          aria-label="Apri contatti.html"
          title="Contatti"
          className="w-10 h-10 flex items-center justify-center rounded text-vscode-muted hover:text-white focus-visible:outline-2 focus-visible:outline-vscode-accent"
        >
          <Mail className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
