import { Code2 } from 'lucide-react';

export default function App() {
  return (
    <main className="min-h-screen bg-vscode-bg text-vscode-text flex items-center justify-center p-6">
      <section className="max-w-lg w-full bg-vscode-sidebar border border-vscode-border rounded-md p-8 shadow-lg">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-vscode-active border border-vscode-border text-vscode-type text-xs font-mono mb-4">
          <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>From optics to code</span>
        </div>

        <h1 className="text-3xl font-bold text-white tracking-tight">
          Stefano Sorrenti
        </h1>
        <p className="text-vscode-keyword font-medium mt-1">
          Junior Full Stack Web Developer
        </p>

        <p className="text-sm text-vscode-muted mt-6 leading-relaxed">
          Scaffold Vite + React + Tailwind CSS v4 pronto con il tema scuro
          stile VS Code. La shell completa dell&apos;editor verrà costruita
          negli step successivi.
        </p>

        <div className="mt-6 pt-4 border-t border-vscode-border flex items-center justify-between text-xs font-mono text-vscode-muted">
          <span>Step 4 · Base pronta</span>
          <span className="px-2 py-0.5 rounded bg-vscode-accent text-white">
            UTF-8
          </span>
        </div>
      </section>
    </main>
  );
}
