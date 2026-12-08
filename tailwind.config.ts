import type { Config } from "tailwindcss"

// Colours are RGB channels in globals.css (:root and .dark), so every token takes an opacity (bg-card/80).
const tone = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

const config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
  	extend: {
  		colors: {
  			border: tone('border'),
  			line: tone('border'),
  			background: tone('background'),
  			paper: tone('background'),
  			bg2: tone('bg2'),
  			bg3: tone('bg3'),
  			sunken: tone('bg2'),
  			foreground: tone('foreground'),
  			ink: tone('foreground'),
  			muted: {
  				DEFAULT: tone('muted'),
  				foreground: tone('muted')
  			},
  			faint: tone('faint'),
  			card: {
  				DEFAULT: tone('card'),
  				foreground: tone('foreground')
  			},
  			popover: {
  				DEFAULT: tone('card'),
  				foreground: tone('foreground')
  			},
  			primary: {
  				DEFAULT: tone('primary'),
  				foreground: tone('primary-foreground')
  			},
  			secondary: {
  				DEFAULT: tone('bg2'),
  				foreground: tone('foreground')
  			},
  			accent: {
  				DEFAULT: tone('accent'),
  				foreground: tone('foreground')
  			},
  			destructive: {
  				DEFAULT: tone('destructive'),
  				foreground: '#ffffff'
  			},
  			marker: {
  				DEFAULT: tone('marker'),
  				soft: tone('marker-soft')
  			},
  			input: tone('border'),
  			ring: tone('ring'),
  			sidebar: {
  				DEFAULT: 'hsl(var(--sidebar-background))',
  				foreground: 'hsl(var(--sidebar-foreground))',
  				primary: 'hsl(var(--sidebar-primary))',
  				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
  				accent: 'hsl(var(--sidebar-accent))',
  				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
  				border: 'hsl(var(--sidebar-border))',
  				ring: 'hsl(var(--sidebar-ring))'
  			}
  		},
  		borderRadius: {
  			box: '10px',
  			card: '14px',
  			panel: '20px'
  		},
  		boxShadow: {
  			xs: 'var(--shadow-xs)',
  			custom: 'var(--shadow-card)',
  			card: 'var(--shadow-card)',
  			hover: 'var(--shadow-hover)',
  			lift: 'var(--shadow-lift)'
  		},
  		letterSpacing: {
  			title: '-0.04em',
  			snug: '-0.015em'
  		},
  		transitionTimingFunction: {
  			spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  			glide: 'cubic-bezier(0.22, 1, 0.36, 1)'
  		},
  		keyframes: {
  			rise: {
  				from: { opacity: '0', transform: 'translateY(10px)', filter: 'blur(4px)' },
  				// "none" at the end, so a finished entrance leaves no containing block for fixed children
  				to: { opacity: '1', transform: 'none', filter: 'none' }
  			},
  			fade: {
  				from: { opacity: '0' },
  				to: { opacity: '1' }
  			},
  			shimmer: {
  				from: { backgroundPosition: '200% 0' },
  				to: { backgroundPosition: '-200% 0' }
  			},
  			// The landing's strips: two copies side by side, moved by one copy's width
  			marquee: {
  				from: { transform: 'translateX(0)' },
  				to: { transform: 'translateX(-50%)' }
  			}
  		},
  		animation: {
  			rise: 'rise 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
  			fade: 'fade 0.4s ease-out both',
  			shimmer: 'shimmer 1.6s linear infinite',
  			marquee: 'marquee var(--marquee-duration, 60s) linear infinite'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
