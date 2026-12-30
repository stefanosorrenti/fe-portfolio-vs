import { formatFileAsCode } from '../utils/formatAsCode.js';

/**
 * Regex con gruppo di cattura (...): passata a line.split(TOKEN_REGEX),
 * divide la riga in un array che conserva sia il testo normale sia i pezzi
 * riconosciuti (commenti, stringhe, tag HTML/JSX e parole chiave), così possiamo
 * colorarli con un semplice .map() senza cicli while né dangerouslySetInnerHTML.
 */
const TOKEN_REGEX =
  /(<!--.*?-->|\/\/.*$|#.*$|".*?"|'.*?'|<\/?[A-Za-z][A-Za-z0-9-]*|\b(?:export|const|function|return|true|false|null|php)\b)/;

// Restituisce la classe colore del tema VS Code per ogni singolo pezzo di testo
function getTokenColor(part) {
  if (part.startsWith('//') || part.startsWith('#') || part.startsWith('<!--')) {
    return 'text-vscode-comment';
  }
  if (part.startsWith('"') || part.startsWith("'")) {
    return 'text-vscode-string';
  }
  if (part.startsWith('<')) {
    return 'text-vscode-type';
  }
  if (/^(export|const|function|return|true|false|null|php)$/.test(part)) {
    return 'text-vscode-keyword';
  }
  return 'text-vscode-text';
}

/**
 * Vista Codice in sola lettura: mostra il contenuto generato da formatAsCode.js
 * con numeri di riga a sinistra e colori del tema scuro stile VS Code.
 */
export default function CodeView({ file }) {
  const code = formatFileAsCode(file.id);
  if (code === null) return null;

  const lines = code.split('\n');

  return (
    <section
      aria-label={`Codice sorgente di ${file.name}`}
      className="py-4 font-mono text-xs sm:text-sm leading-6 overflow-x-auto"
    >
      <div className="min-w-max">
        {lines.map((line, lineIndex) => (
          <div key={lineIndex} className="flex px-2 hover:bg-vscode-hover/40">
            {/* Colonna numeri di riga non selezionabile (chi copia il codice non copia i numeri) */}
            <span
              aria-hidden="true"
              className="w-10 sm:w-12 pr-4 text-right text-vscode-muted select-none shrink-0"
            >
              {lineIndex + 1}
            </span>

            {/* Se la riga è vuota usa uno spazio per mantenere l'altezza della riga */}
            <pre className="m-0 whitespace-pre">
              {line === ''
                ? ' '
                : line.split(TOKEN_REGEX).map((part, i) => (
                    <span key={i} className={getTokenColor(part)}>
                      {part}
                    </span>
                  ))}
            </pre>
          </div>
        ))}
      </div>
    </section>
  );
}
