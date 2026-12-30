/**
 * Generatore della Vista Codice (sola lettura).
 *
 * Questo file NON esegue codice PHP/Python/HTML nel browser: legge i dati reali
 * da src/data/ (unica fonte di dati) e li trasforma in una stringa di testo
 * formattata secondo la sintassi dell'estensione del file aperto (.md, .json, .js,
 * .py, .php, .jsx, .html), così non serve duplicare i contenuti.
 */

import { getFileById } from '../data/files.js';
import { profile } from '../data/profile.js';
import { skills } from '../data/skills.js';
import { journey } from '../data/journey.js';
import { projects, getProjectBySlug } from '../data/projects.js';
import { contacts } from '../data/contacts.js';

// Usa JSON.stringify per aggiungere le virgolette e fare l'escape automatico
// di eventuali virgolette interne, a capo o caratteri speciali nei testi.
function quoteJs(value) {
  return JSON.stringify(value ?? '');
}

// Converte i caratteri speciali HTML (&, <, >, ") in entità sicure,
// così i testi inseriti dentro codice HTML o JSX non rompono la sintassi dei tag.
function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// Costruisce il Markdown di README.md unendo un array di righe con '\n'
function formatReadme() {
  const projectLines = projects
    .map((p) => `- **${p.title}** (\`projects/${p.fileName}\`) — ${p.summary}`)
    .join('\n');

  return [
    `# ${profile.name}`,
    '',
    `> ${profile.tagline}`,
    '',
    `**${profile.role}** · ${profile.previousRole}`,
    '',
    profile.summary,
    '',
    '## Navigazione rapida',
    '- [Chi sono](/chi-sono)',
    '- [Skills](/skills)',
    '- [Percorso](/percorso)',
    '- [CV (PDF)](/cv)',
    '- [Contatti](/contatti)',
    '',
    '## Progetti',
    projectLines,
  ].join('\n');
}

// Costruisce il Markdown di chi-sono.md a partire da profile.js
function formatChiSono() {
  const paragraphs = profile.bioParagraphs.join('\n\n');
  return [
    `# Chi sono — ${profile.name}`,
    '',
    `- **Ruolo:** ${profile.role}`,
    `- **Background:** ${profile.previousRole}`,
    `- **Filo conduttore:** ${profile.tagline}`,
    `- **Città:** ${profile.location}`,
    `- **Disponibilità:** ${profile.availability}`,
    '',
    '## La mia storia',
    '',
    paragraphs,
  ].join('\n');
}

// Serializza l'array journey in formato modulo JavaScript leggibile (indentazione 2 spazi)
function formatJourney() {
  const serialized = JSON.stringify(journey, null, 2);
  return `export const percorso = ${serialized};\n`;
}

function formatProjectJs(project) {
  return [
    `export const boolcomics = {`,
    `  title: ${quoteJs(project.title)},`,
    `  summary: ${quoteJs(project.summary)},`,
    `  role: ${quoteJs(project.role)},`,
    `  technologies: ${JSON.stringify(project.technologies)},`,
    `  demoUrl: ${quoteJs(project.demoUrl || '[DA COMPILARE]')},`,
    `  githubUrl: ${quoteJs(project.githubUrl || '[DA COMPILARE]')},`,
    `};`,
  ].join('\n');
}

function formatProjectPython(project) {
  const techs = project.technologies.map((t) => quoteJs(t)).join(', ');
  return [
    `filo = {`,
    `    "title": ${quoteJs(project.title)},`,
    `    "summary": ${quoteJs(project.summary)},`,
    `    "role": ${quoteJs(project.role)},`,
    `    "technologies": [${techs}],`,
    `    "demo_url": ${quoteJs(project.demoUrl || '[DA COMPILARE]')},`,
    `    "github_url": ${quoteJs(project.githubUrl || '[DA COMPILARE]')},`,
    `}`,
  ].join('\n');
}

function formatProjectPhp(project) {
  const techs = project.technologies.map((t) => quoteJs(t)).join(', ');
  return [
    `<?php`,
    ``,
    `$ilMioTaTU = [`,
    `    'title' => ${quoteJs(project.title)},`,
    `    'summary' => ${quoteJs(project.summary)},`,
    `    'role' => ${quoteJs(project.role)},`,
    `    'technologies' => [${techs}],`,
    `    'demo_url' => ${quoteJs(project.demoUrl || '[DA COMPILARE]')},`,
    `    'github_url' => ${quoteJs(project.githubUrl || '[DA COMPILARE]')},`,
    `];`,
  ].join('\n');
}

function formatProjectJsx(project) {
  const techList = project.technologies
    .map((tech) => `        <li>${escapeHtml(tech)}</li>`)
    .join('\n');

  return [
    `export function PortfolioProject() {`,
    `  return (`,
    `    <article>`,
    `      <h1>${escapeHtml(project.title)}</h1>`,
    `      <p>${escapeHtml(project.summary)}</p>`,
    `      <p>Ruolo: ${escapeHtml(project.role)}</p>`,
    `      <ul>`,
    techList,
    `      </ul>`,
    `    </article>`,
    `  );`,
    `}`,
  ].join('\n');
}

// Seleziona il formattatore giusto in base all'estensione del progetto (.js, .py, .php, .jsx)
function formatProjectCode(file) {
  const project = getProjectBySlug(file.projectSlug);
  if (!project) return '';

  const formatters = {
    js: formatProjectJs,
    py: formatProjectPython,
    php: formatProjectPhp,
    jsx: formatProjectJsx,
  };

  const formatter = formatters[file.extension];
  return formatter ? formatter(project) : '';
}

// Genera il codice HTML semantico del form Web3Forms, incluso il campo honeypot "botcheck":
// è una checkbox nascosta agli utenti reali che i bot automatici tendono a spuntare,
// permettendo a Web3Forms di bloccare lo spam senza CAPTCHA.
function formatContattiHtml() {
  return [
    `<!doctype html>`,
    `<html lang="it">`,
    `  <head>`,
    `    <meta charset="UTF-8" />`,
    `    <title>Contatti — ${escapeHtml(profile.name)}</title>`,
    `  </head>`,
    `  <body>`,
    `    <main>`,
    `      <h1>Contatti</h1>`,
    `      <p>Email: ${escapeHtml(contacts.email)}</p>`,
    `      <p>GitHub: ${escapeHtml(contacts.githubUrl || '[DA COMPILARE]')}</p>`,
    `      <p>LinkedIn: ${escapeHtml(contacts.linkedinUrl || '[DA COMPILARE]')}</p>`,
    ``,
    `      <form action="https://api.web3forms.com/submit" method="POST">`,
    `        <label for="name">Nome</label>`,
    `        <input id="name" name="name" type="text" required />`,
    ``,
    `        <label for="email">Email</label>`,
    `        <input id="email" name="email" type="email" required />`,
    ``,
    `        <label for="message">Messaggio</label>`,
    `        <textarea id="message" name="message" required></textarea>`,
    ``,
    `        <!-- Honeypot antispam Web3Forms -->`,
    `        <input type="checkbox" name="botcheck" style="display: none" />`,
    ``,
    `        <p class="privacy">${escapeHtml(contacts.privacyNotice)}</p>`,
    `        <button type="submit">Invia messaggio</button>`,
    `      </form>`,
    `    </main>`,
    `  </body>`,
    `</html>`,
  ].join('\n');
}

/**
 * Funzione "centralino": dato l'id di un file, restituisce il testo formattato
 * da mostrare nella vista codice. Restituisce null se hasCodeView è false (es. cv.pdf).
 */
export function formatFileAsCode(fileId) {
  const file = getFileById(fileId);
  if (!file || !file.hasCodeView) {
    return null;
  }

  if (file.projectSlug) {
    return formatProjectCode(file);
  }
// Per i file generati dinamicamente (README.md, chi-sono.md, skills.json, percorso.js, contatti.html)
  switch (file.id) {
    case 'readme':
      return formatReadme();
    case 'chi-sono':
      return formatChiSono();
    case 'skills':
      return JSON.stringify(skills, null, 2);
    case 'percorso':
      return formatJourney();
    case 'contatti':
      return formatContattiHtml();
    default:
      return null;
  }
}
