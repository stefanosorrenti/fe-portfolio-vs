import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Configurazione Vite: abilita React (JSX/Fast Refresh) e il plugin ufficiale di Tailwind CSS v4
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
