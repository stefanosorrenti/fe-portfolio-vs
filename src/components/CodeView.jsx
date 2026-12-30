import { formatFileAsCode } from '../utils/formatAsCode.js';

/**
 * Espressione regolare usata dal tokenizer leggero per riconoscere in un solo passaggio:
 * 1. Commenti HTML (<!-- ... -->)
 * 2. Commenti su riga singola (//... o #...)
 * 3. Stringhe tra doppi apici o apici singoli
 * 4. Tag HTML/JSX (<tag> o </tag>)
 * 5. Parole chiave comuni tra JS, Python, PHP e JSON
 * 6. Numeri
 *
 * Nota di sicurezza: i token vengono renderizzati come normali <span> React,
 * senza mai usare dangerouslySetInnerHTML.
 */
const TOKEN_REGEX =
  /(<!--[\s\S]*?-->|\/\/.*$|#.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|<\/?[A-Za-z][A-Za-z0-9-]*|\b(?:export|const|let|function|return|import|from|true|false|null|php)\b|\b\d+\b)/gm;

function getTokenClass(token) {
  if (
    token.startsWith('//') ||
    token.startsWith('#') ||
    token.startsWith('<!--')
  ) {
    return 'text-vscode-comment';
  }
  if (token.startsWith('"') || token.startsWith("'")) {
    return 'text-vscode-string';
  }
  if (token.startsWith('<')) {
    return 'text-vscode-type';
  }
  if (/^\d+$/.test(token)) {
    return 'text-vscode-number';
  }
  return 'text-vscode-keyword';
}

// Spezza una singola riga di codice in frammenti di testo normale e <span> colorati
function highlightLine(line) {
  if (!line) return ' ';

  const parts = [];
  let lastIndex = 0;
  TOKEN_REGEX.lastIndex = 0;

  let match;
  while ((match = TOKEN_REGEX.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    parts.push(
      <span key={`${match.index}-${token}`} className={getTokenClass(token)}>
        {token}
      </span>
    );
    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts;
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
        {lines.map((line, index) => (
          <div
            key={index}
            className="flex px-2 hover:bg-vscode-hover/40"
          >
            {/* Colonna numeri di riga non selezionabile (così chi copia il codice non copia i numeri) */}
            <span
              aria-hidden="true"
              className="w-10 sm:w-12 pr-4 text-right text-vscode-muted select-none shrink-0"
            >
              {index + 1}
            </span>
            <pre className="m-0 whitespace-pre text-vscode-text">
              {highlightLine(line)}
            </pre>
          </div>
        ))}
      </div>
    </section>
  );
}
