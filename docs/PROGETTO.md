# PROGETTO.md — Specifica del Portfolio VS Code

## Contesto e identità
- **Autore:** Stefano Sorrenti — Junior Full Stack Web Developer, ex ottico optometrista.
- **Filo conduttore:** *"From optics to code"*.
- **Competenze dichiarate:** HTML, CSS, JavaScript, React, Tailwind CSS, Vite, Node.js, Express, PHP, Laravel, MySQL.
- **Lingua:** solo italiano (con payoff *"From optics to code"* e termini tecnici in inglese; niente i18n).

## Stack e architettura
- **Cartella di lavoro:** `fe-portfolio-vs/` (solo front-end; nessun backend né database).
- **Tecnologie:** React + Vite + Tailwind CSS.
- **Dipendenze:** minimali (solo lo stretto necessario; es. `lucide-react` per le icone, `fetch` nativa per il form).
- **Unica fonte di verità (`src/data/`):** ogni contenuto è definito una sola volta nei file dati e utilizzato sia per renderizzare l'anteprima visuale sia per generare la vista codice coerente con l'estensione del file.
- **Tema:** solo tema scuro classico ispirato a VS Code (`#1e1e1e`, `#252526`, `#333333`, `#007acc`), senza selettore tema e senza loghi o marchi Microsoft.

## Albero dei file nella sidebar e URL dedicati
La cartella `projects/` è **aperta di default** nella sidebar e all'avvio viene aperto `README.md` (panoramica immediata per i recruiter con link diretti a progetti, CV e contatti).

```text
STEFANO-SORRENTI/
├── README.md                 → /
├── chi-sono.md               → /chi-sono
├── skills.json               → /skills
├── percorso.js               → /percorso
├── projects/                 (aperta di default)
│   ├── boolcomics.js         → /projects/boolcomics
│   ├── filo.py               → /projects/filo
│   ├── il-mio-tatu.php       → /projects/il-mio-tatu
│   └── portfolio.jsx         → /projects/portfolio
├── contatti.html             → /contatti
└── cv.pdf                    → /cv
```

### Progetti confermati
1. **Boolcomics** (`projects/boolcomics.js`)
2. **Filo** (`projects/filo.py`)
3. **Il mio taTU** (`projects/il-mio-tatu.php`)
4. **Portfolio** (`projects/portfolio.jsx`)

Ogni scheda progetto mostra: cosa fa il progetto, il ruolo di Stefano, le tecnologie usate, gli screenshot, i link alla demo live e al repository GitHub.

## Comportamento dell'interfaccia
- **Tab editor:** i file selezionati nella sidebar si aprono a destra in tab (apri, cambia tab, chiudi tab).
- **Anteprima e Codice:** ogni file (tranne `cv.pdf`) si apre in modalità **Anteprima** con un pulsante per passare alla **Vista Codice** generata dagli stessi dati, coerente con l'estensione del file (`.md`, `.json`, `.js`, `.py`, `.php`, `.jsx`, `.html`).
- **`cv.pdf`:** mostra l'anteprima del CV e un pulsante diretto **Scarica PDF** (nessuna vista codice binario).
- **Mobile:** la sidebar funziona come drawer a scomparsa.
- **Accessibilità e navigazione:** un URL pulito per ogni file, navigazione da tastiera tra file e tab, contrasto WCAG adeguato.

## Elementi stile VS Code
- **v1 (essenziali):**
  - **Activity bar minimale:** toggle Explorer + link rapidi (GitHub, LinkedIn, Contatti).
  - **Breadcrumb:** percorso del file aperto sopra l'area editor.
  - **Numeri di riga:** mostrati solo nella vista codice.
  - **Status bar:** barra in fondo con stato (*"From optics to code"*), linguaggio del file attivo e codifica UTF-8.
- **v2 (da fare dopo):**
  - Ricerca rapida (`Ctrl+P`).
- **Da evitare:**
  - Terminale.

## Form di contatto (`contatti.html`)
- **Servizio:** Web3Forms (piano gratuito: 250 invii/mese).
- **Implementazione:** `fetch` POST nativa, nessuna dipendenza esterna.
- **Chiave:** `VITE_WEB3FORMS_ACCESS_KEY` (pubblica via variabile d'ambiente; nessuna chiave segreta nel codice).
- **Requisiti:** validazione campi lato client, stati di invio/successo/errore, campo honeypot antispam, informativa privacy breve.

## Pubblicazione
- **Piattaforma:** Vercel (deploy automatico da GitHub).
- **Routing SPA:** configurazione `vercel.json` per riscrivere le rotte verso `index.html`, evitando errori 404 al refresh diretto di URL come `/chi-sono` o `/projects/boolcomics`.

## Note tecniche da documentazione ufficiale (verificate nello Step 2)
- **Vite + React (`vite.dev`):** scaffold con `npm create vite@latest . -- --template react` (JavaScript/JSX per semplicità).
- **Tailwind CSS v4 (`tailwindcss.com`):** plugin ufficiale `@tailwindcss/vite` in `vite.config.js` e singolo `@import "tailwindcss";` in `src/index.css` (senza `tailwind.config.js` né `postcss.config.js` legacy; colori tema VS Code definibili in `@theme`).
- **Web3Forms (`web3forms.com`):** `POST https://api.web3forms.com/submit` via `fetch` con `FormData`, `access_key` da `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY`, e campo honeypot ufficiale `<input type="checkbox" name="botcheck" ... />` nascosto.
- **Vercel (`vercel.com`):** `vercel.json` in root con `rewrites: [{ "source": "/(.*)", "destination": "/index.html" }]` (i file fisici come `cv.pdf` e gli asset statici hanno precedenza automatica).
