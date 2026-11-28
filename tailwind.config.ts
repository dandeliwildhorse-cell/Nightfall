import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { midnight: '#0B0F0E', forest: '#0F3D32', emerald: '#145A48', gold: '#D4A857', ivory: '#F4EFE6' } } }, plugins: [] };
export default config;
