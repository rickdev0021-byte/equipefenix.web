/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				primary: '#FF7A00',
				'primary-dark': '#E66A00',
				secondary: '#0B0B0B',
				background: '#0B0B0B',
				surface: '#111111',
				'surface-light': '#1A1A1A',
				border: '#222222',
				'text-primary': '#FFFFFF',
				'text-muted': '#A0A0A0',
			},
			fontFamily: {
				sans: ['Inter', 'system-ui', 'sans-serif'],
			},
		},
	},
	plugins: [],
};