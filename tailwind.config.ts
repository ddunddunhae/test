import type { Config } from 'tailwindcss';
import { semantics } from './src/styles/tokens';

export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ...semantics,
      },
    },
  },
  plugins: [],
} satisfies Config;
