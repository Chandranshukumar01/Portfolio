/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ["class"],
	content: [
		"./src/**/*.{js,jsx,ts,tsx}",
		"./public/index.html"
	],
	theme: {
		extend: {
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			colors: {
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				chart: {
					'1': 'hsl(var(--chart-1))',
					'2': 'hsl(var(--chart-2))',
					'3': 'hsl(var(--chart-3))',
					'4': 'hsl(var(--chart-4))',
					'5': 'hsl(var(--chart-5))'
				},
				// Premium Design System Colors (linked to premium.css)
				teal: {
					50: 'var(--color-teal-50)',
					100: 'var(--color-teal-100)',
					200: 'var(--color-teal-200)',
					300: 'var(--color-teal-300)',
					400: 'var(--color-teal-400)',
					500: 'var(--color-teal-500)',
					600: 'var(--color-teal-600)',
					700: 'var(--color-teal-700)',
					800: 'var(--color-teal-800)',
					900: 'var(--color-teal-900)',
				},
				indigo: {
					50: 'var(--color-indigo-50)',
					100: 'var(--color-indigo-100)',
					200: 'var(--color-indigo-200)',
					300: 'var(--color-indigo-300)',
					400: 'var(--color-indigo-400)',
					500: 'var(--color-indigo-500)',
					600: 'var(--color-indigo-600)',
					700: 'var(--color-indigo-700)',
					800: 'var(--color-indigo-800)',
					900: 'var(--color-indigo-900)',
				},
				amber: {
					50: 'var(--color-amber-50)',
					100: 'var(--color-amber-100)',
					200: 'var(--color-amber-200)',
					300: 'var(--color-amber-300)',
					400: 'var(--color-amber-400)',
					500: 'var(--color-amber-500)',
					600: 'var(--color-amber-600)',
					700: 'var(--color-amber-700)',
					800: 'var(--color-amber-800)',
					900: 'var(--color-amber-900)',
				},
				slate: {
					50: 'var(--color-slate-50)',
					100: 'var(--color-slate-100)',
					200: 'var(--color-slate-200)',
					300: 'var(--color-slate-300)',
					400: 'var(--color-slate-400)',
					500: 'var(--color-slate-500)',
					600: 'var(--color-slate-600)',
					700: 'var(--color-slate-700)',
					800: 'var(--color-slate-800)',
					900: 'var(--color-slate-900)',
					950: 'var(--color-slate-950)',
				}
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
};