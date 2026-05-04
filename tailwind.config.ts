import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{md,mdx}',
  ],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '1.5rem',
        lg: '2rem',
        xl: '2.5rem',
      },
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        obsidian: 'var(--dd-obsidian)',
        midnight: 'var(--dd-midnight)',
        graphite: 'var(--dd-graphite)',
        steel: 'var(--dd-steel)',
        sand: 'var(--dd-sand)',
        amber: 'var(--dd-amber)',
        ember: 'var(--dd-ember)',
        forest: 'var(--dd-deep-green)',
        navy: 'var(--dd-navy)',
        mist: 'var(--dd-mist)',
        bone: 'var(--dd-bone)',
        emerald: 'var(--dd-emerald)',
        signal: 'var(--dd-signal)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'var(--font-inter)', 'sans-serif'],
        arabic: ['var(--font-noto-arabic)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        display: ['72px', { lineHeight: '80px', letterSpacing: '-0.03em', fontWeight: '600' }],
        h1: ['56px', { lineHeight: '64px', letterSpacing: '-0.02em', fontWeight: '600' }],
        h2: ['40px', { lineHeight: '48px', letterSpacing: '-0.02em', fontWeight: '600' }],
        h3: ['28px', { lineHeight: '36px', letterSpacing: '-0.01em', fontWeight: '600' }],
        h4: ['20px', { lineHeight: '28px', letterSpacing: '0', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '30px', fontWeight: '400' }],
        body: ['16px', { lineHeight: '26px', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '22px', fontWeight: '400' }],
        caption: ['12px', { lineHeight: '18px', letterSpacing: '0.05em', fontWeight: '500' }],
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '24px',
      },
      maxWidth: {
        prose: '60ch',
        content: '1280px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 600ms ease-out',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
        'sand-gradient': 'linear-gradient(135deg, #C9A961 0%, #E8B86C 50%, #D97757 100%)',
      },
    },
  },
  plugins: [],
}

export default config
