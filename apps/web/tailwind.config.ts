import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { ink:'#14262B', primary:'#1D5C68', muted:'#4C6168', crisis:'#9F2F2F' }, fontFamily:{sans:['Atkinson Hyperlegible','system-ui','sans-serif']} } }, plugins: [] } satisfies Config;
