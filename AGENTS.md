# AGENTS.md — Regole operative del progetto

> **Prima di iniziare ogni step:** leggi sempre `docs/PROGETTO.md` e `docs/STATO.md`.
> **A fine di ogni step:** aggiorna `docs/STATO.md` (step completati, step corrente, prossimi step).

## Regole tecniche
- **Semplicità prima di tutto:** codice chiaro, best practice, componenti piccoli e leggibili, poche dipendenze, nessuna astrazione prematura "per il futuro".
- **Codice ben commentato:** commenta il codice in italiano in modo chiaro e utile, spiegando cosa fa il codice soprattutto nei passaggi più tecnici, così da renderlo facile da leggere e capire.
- **Solo front-end:** React, Vite e Tailwind CSS dentro `fe-portfolio-vs/`. Nessun backend né database.
- **Tema e identità visiva:** solo tema scuro classico ispirato a Visual Studio Code, senza selettore tema e senza loghi o marchi Microsoft.
- **Unica fonte di verità:** ogni contenuto va scritto una sola volta in `src/data/` e riusato sia nell'anteprima visuale sia nella vista codice.
- **Zero contenuti inventati:** non inventare mai testi, progetti, link, screenshot o dati personali. Se manca un'informazione, chiedila all'utente o usa segnaposto espliciti `[DA COMPILARE]`.
- **UX & Accessibilità:** un recruiter deve trovare chi sono, progetti, CV e contatti in pochi secondi; ogni file ha un URL dedicato; navigazione completa da tastiera; buon contrasto WCAG.
- **Form di contatto:** Web3Forms (`fetch` nativa), validazione client, stati di invio/successo/errore, campo honeypot antispam, informativa privacy breve, nessuna chiave segreta nel codice (usa `VITE_WEB3FORMS_ACCESS_KEY`).

## Gestione Git
- Commit, push e branch sono gestiti **solo dall'utente**: non eseguire alcun comando `git` che modifichi il repository (niente `init`, `add`, `commit`, `push`, `branch`, `checkout`, `reset`, ecc.).

## Flusso di lavoro
- **Ruoli:** Neon pianifica e revisiona; Hydrogen scrive il codice e verifica.
- **Prima di ogni step:** dichiara cosa farai, quali file tocchi e perché.
- **Dopo ogni step:** spiega il codice in modo semplice, indica come provarlo e **fermati** in attesa di approvazione prima di procedere.
