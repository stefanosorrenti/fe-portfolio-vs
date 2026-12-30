import { useState } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  Send,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { contacts } from '../data/contacts.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Valida i campi del form lato client prima dell'invio.
 * Restituisce un oggetto con gli eventuali messaggi di errore per ciascun campo.
 */
function validateForm({ name = '', email = '', message = '' }) {
  const errors = {};

  if (!name.trim()) {
    errors.name = 'Inserisci il tuo nome.';
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Inserisci un indirizzo email valido.';
  }

  if (message.trim().length < 10) {
    errors.message = 'Scrivi un messaggio di almeno 10 caratteri.';
  }

  return errors;
}

/**
 * Vista Anteprima di contatti.html (/contatti).
 * Raccoglie tutti i campi del form in un solo colpo con new FormData(form)
 * e li invia tramite fetch nativa a Web3Forms (nessuna chiave segreta nel codice:
 * usa la variabile pubblica import.meta.env.VITE_WEB3FORMS_ACCESS_KEY).
 */
export default function ContattiView() {
  // Solo 3 stati essenziali: errori per campo, stato invio e messaggio di esito
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedbackMessage, setFeedbackMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedbackMessage('');

    // Raccoglie tutti i campi del form in un colpo solo e li converte in oggetto JS (Object.fromEntries)
    const form = event.currentTarget;
    const payload = new FormData(form);
    const values = Object.fromEntries(payload);

    // 1. Validazione lato client
    const errors = validateForm(values);
    if (Object.keys(errors).length > 0) { // Dato che un oggetto in JS non ha il metodo .length, si controlla la lunghezza dell'array delle chiavi, se ne è maggiore di 0 significa che ci sono errori
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});

    // 2. Honeypot antispam: se la checkbox nascosta è spuntata da un bot,
    // simuliamo il successo e resettiamo il form senza inviare nulla
    if (values.botcheck) {
      setStatus('success');
      setFeedbackMessage('Messaggio inviato con successo! Ti risponderò il prima possibile.');
      form.reset();
      return;
    }

    // 3. Controllo presenza della chiave pubblica Web3Forms in ambiente (.env.local / Vercel)
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus('error');
      setFeedbackMessage(
        "Configurazione mancante: imposta VITE_WEB3FORMS_ACCESS_KEY in .env.local per abilitare l'invio."
      );
      return;
    }

    // 4. Aggiunge chiave e oggetto al FormData già pronto e invia via fetch nativa
    setStatus('submitting');
    payload.append('access_key', accessKey);
    payload.append('subject', 'Nuovo messaggio dal Portfolio VS Code');
    payload.set('botcheck', '');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setFeedbackMessage(
          'Messaggio inviato con successo! Ti risponderò il prima possibile.'
        );
        setFieldErrors({});
        // Svuota tutti i campi del form HTML in una sola riga
        form.reset();
      } else {
        setStatus('error');
        setFeedbackMessage(
          data.message || "Errore durante l'invio del messaggio. Riprova tra poco."
        );
      }
    } catch {
      setStatus('error');
      setFeedbackMessage(
        'Errore di rete: impossibile contattare il servizio di invio.'
      );
    }
  }

  const hasEmail = contacts.email && contacts.email !== '[DA COMPILARE]';

  // Tabella dei 3 riquadri di contatto generati da src/data/contacts.js
  const contactItems = [
    {
      label: 'Email',
      value: contacts.email,
      href: hasEmail ? `mailto:${contacts.email}` : '',
      external: false,
      icon: Mail,
    },
    {
      label: 'GitHub',
      value: contacts.githubUrl ? 'Apri profilo' : '[DA COMPILARE]',
      href: contacts.githubUrl,
      external: true,
      icon: Github,
    },
    {
      label: 'LinkedIn',
      value: contacts.linkedinUrl ? 'Apri profilo' : '[DA COMPILARE]',
      href: contacts.linkedinUrl,
      external: true,
      icon: Linkedin,
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-5 py-8 sm:px-10 sm:py-12">
      {/* Intestazione */}
      <header>
        <p className="text-xs font-mono text-vscode-type mb-2">contatti.html</p>
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Contatti
        </h1>
        <p className="text-sm text-vscode-muted mt-1">
          Scrivimi per collaborazioni, opportunità o informazioni sui progetti.
        </p>
      </header>

      {/* Recapiti diretti */}
      <section aria-label="Recapiti diretti" className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8">
        {contactItems.map((item) => {
          const Icon = item.icon;
          // Se c'è un link usa il tag <a>, altrimenti un semplice <div>
          const Wrapper = item.href ? 'a' : 'div';

          return (
            <Wrapper
              key={item.label}
              href={item.href || undefined}
              target={item.href && item.external ? '_blank' : undefined}
              rel={item.href && item.external ? 'noopener noreferrer' : undefined}
              className={`bg-vscode-sidebar border border-vscode-border rounded-md p-4 flex items-start gap-3 ${
                item.href
                  ? 'hover:border-vscode-accent focus-visible:outline-2 focus-visible:outline-vscode-accent'
                  : ''
              }`}
            >
              <Icon className="w-4 h-4 text-vscode-type mt-0.5 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-mono text-vscode-muted">{item.label}</p>
                <p className={`text-sm mt-0.5 truncate ${item.href ? 'text-white' : 'text-vscode-muted'}`}>
                  {item.value}
                </p>
              </div>
            </Wrapper>
          );
        })}
      </section>

      {/* Form di contatto Web3Forms */}
      <section
        aria-labelledby="contatti-form-title"
        className="bg-vscode-sidebar border border-vscode-border rounded-md p-6 mt-8"
      >
        <h2 id="contatti-form-title" className="text-base font-semibold text-white mb-4">
          Invia un messaggio
        </h2>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Campo Nome */}
          <div>
            <label htmlFor="contact-name" className="block text-xs font-mono text-vscode-muted mb-1.5">
              Nome
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
              placeholder="Il tuo nome"
              className="w-full px-3 py-2 rounded bg-vscode-bg border border-vscode-border text-sm text-vscode-text placeholder:text-vscode-muted/60 focus:outline-none focus:border-vscode-accent"
            />
            {fieldErrors.name && (
              <p id="contact-name-error" className="text-xs text-red-400 mt-1">
                {fieldErrors.name}
              </p>
            )}
          </div>

          {/* Campo Email */}
          <div>
            <label htmlFor="contact-email" className="block text-xs font-mono text-vscode-muted mb-1.5">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
              placeholder="nome@esempio.it"
              className="w-full px-3 py-2 rounded bg-vscode-bg border border-vscode-border text-sm text-vscode-text placeholder:text-vscode-muted/60 focus:outline-none focus:border-vscode-accent"
            />
            {fieldErrors.email && (
              <p id="contact-email-error" className="text-xs text-red-400 mt-1">
                {fieldErrors.email}
              </p>
            )}
          </div>

          {/* Campo Messaggio */}
          <div>
            <label htmlFor="contact-message" className="block text-xs font-mono text-vscode-muted mb-1.5">
              Messaggio
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              aria-invalid={Boolean(fieldErrors.message)}
              aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
              placeholder="Scrivi qui il tuo messaggio..."
              className="w-full px-3 py-2 rounded bg-vscode-bg border border-vscode-border text-sm text-vscode-text placeholder:text-vscode-muted/60 focus:outline-none focus:border-vscode-accent resize-y"
            />
            {fieldErrors.message && (
              <p id="contact-message-error" className="text-xs text-red-400 mt-1">
                {fieldErrors.message}
              </p>
            )}
          </div>

          {/* Campo honeypot antispam Web3Forms (nascosto agli utenti umani) */}
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          {/* Informativa privacy breve */}
          <p className="flex items-start gap-2 text-xs text-vscode-muted leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-vscode-type shrink-0 mt-0.5" aria-hidden="true" />
            <span>{contacts.privacyNotice}</span>
          </p>

          {/* Messaggio di stato dopo il tentativo di invio */}
          {status === 'success' && feedbackMessage && (
            <div
              role="status"
              className="flex items-start gap-2 p-3 rounded bg-emerald-950/50 border border-emerald-700/60 text-sm text-emerald-200"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{feedbackMessage}</span>
            </div>
          )}

          {status === 'error' && feedbackMessage && (
            <div
              role="alert"
              className="flex items-start gap-2 p-3 rounded bg-red-950/50 border border-red-700/60 text-sm text-red-200"
            >
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{feedbackMessage}</span>
            </div>
          )}

          {/* Pulsante di invio */}
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-vscode-accent text-white text-sm font-medium hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-vscode-accent"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>{status === 'submitting' ? 'Invio in corso...' : 'Invia messaggio'}</span>
          </button>
        </form>
      </section>
    </div>
  );
}
