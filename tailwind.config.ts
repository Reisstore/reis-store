import type { Config } from 'tailwindcss';
// Tema claro igual ao Recife (Nuvemshop). Os nomes antigos (ink/cream/gold...) foram mantidos
// para não quebrar telas existentes: ink = fundo, cream = texto, gold = cor primária (preto).
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#ffffff',
        panel: '#f4f4f4',
        cream: '#000000',
        gold: '#000000',
        mute: '#6b6b6b',
        line: '#e3e3e3',
        accent: '#f0b400', // amarelo das parcelas/descontos (#ffc107 no tema)
        badge: '#c0392b',
        ok: '#1e8e3e',
      },
      fontFamily: {
        sans: ['Lexend', 'system-ui', 'sans-serif'],
        exa: ['"Lexend Exa"', 'Lexend', 'sans-serif'],
        serif: ['"Lexend Exa"', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
