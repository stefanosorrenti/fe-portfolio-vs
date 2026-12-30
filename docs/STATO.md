# STATO.md — Avanzamento del progetto

**Ultimo aggiornamento:** 2026-12-30

## Step completati
- **Step 0:** Intervista iniziale, definizione requisiti e approvazione del piano di lavoro.
- **Step 1:** Creazione di `AGENTS.md`, `docs/PROGETTO.md` e `docs/STATO.md`.
- **Step 2:** Ricerca skill nel Marketplace e verifica documentazione ufficiale aggiornata per Vite, React, Tailwind CSS v4, Web3Forms e Vercel.
- **Step 3:** Generazione mockup Desktop e Mobile salvati in `docs/mockups/`.
- **Step 4:** Scaffold Vite + React + Tailwind CSS v4, tema scuro VS Code, `vercel.json`, `.env.example` e verifica build.
- **Step 5:** Creazione modello dati in `src/data/` (con segnaposto `[DA COMPILARE]`) e generatore vista codice `src/utils/formatAsCode.js`.
- **Step 6:** Shell VS Code (Activity bar, Sidebar + drawer mobile, Tab bar, Breadcrumb, CodeView con numeri di riga, Status bar, routing via URL e navigazione da tastiera).
- **Step 7:** Viste `README.md`, `chi-sono.md`, `skills.json` e `percorso.js`.
- **Step 8:** Viste progetti (`projects/*`) e `cv.pdf`.
- **Step 9:** `contatti.html` con form Web3Forms.
- **Step 10:** Accessibilità (skip link, titolo scheda dinamico, focus visibile), verifica finale e preparazione deploy Vercel.

## Step corrente
- **v1 completata (Step 0–10)** — pronta per l'inserimento dei contenuti reali in `src/data/`, del file `public/cv.pdf` e per il deploy su Vercel.

## Prossimi step
- Compilare i contenuti reali (vedi checklist sotto) e aggiungere `public/cv.pdf`.
- Configurare `VITE_WEB3FORMS_ACCESS_KEY` su Vercel e pubblicare.
- (v2 opzionale) Ricerca rapida (`Ctrl+P`).

---

## Contenuti reali da raccogliere dall'utente (prima dello Step 5)
> Finché non vengono forniti, nei file compariranno solo segnaposto `[DA COMPILARE]`.

- [ ] **Profilo (`README.md` / `chi-sono.md`):** presentazione breve, bio completa *"From optics to code"*, disponibilità/città.
- [ ] **Percorso (`percorso.js`):** tappe formative e lavorative (ottica/optometria → sviluppo web, date/periodi, descrizione breve).
- [ ] **Skills (`skills.json`):** eventuale conferma/organizzazione delle tecnologie già elencate.
- [ ] **Progetto 1 — Boolcomics (`projects/boolcomics.js`):** descrizione, tuo ruolo, tecnologie, screenshot, link Demo e GitHub.
- [ ] **Progetto 2 — Filo (`projects/filo.py`):** descrizione, tuo ruolo, tecnologie, screenshot, link Demo e GitHub.
- [ ] **Progetto 3 — Il mio taTU (`projects/il-mio-tatu.php`):** descrizione, tuo ruolo, tecnologie, screenshot, link Demo e GitHub.
- [ ] **Progetto 4 — Portfolio (`projects/portfolio.jsx`):** link GitHub (e demo post-deploy).
- [ ] **CV (`cv.pdf`):** file PDF reale da inserire in `public/`.
- [ ] **Contatti e Social:** link GitHub, LinkedIn, email pubblica di riferimento e Access Key pubblica Web3Forms.
