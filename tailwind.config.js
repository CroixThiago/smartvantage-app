/** * SMARTVANTAGE - DESIGN SYSTEM MASTER CONFIG 
 * Versão: 0.1 (Mobile-First Architecture)
 * Engine Target: Antigravity / React / Tailwind CSS
 */

const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  // 1. ISOLAMENTO DE RENDERIZAÇÃO (ANTIGRAVITY ENGINE)
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],

  // 2. ESTRUTURA DE TEMAS E TOKENS
  theme: {
    // Breakpoints inferidos para escalabilidade futura (Mobile -> Desktop)
    screens: {
      'xs': '375px',   // iPhone Mini / Pro base (Evidência visual principal)
      'sm': '480px',   // Mobile Large
      'md': '768px',   // Tablet Portrait
      'lg': '1024px',  // Desktop Base / Tablet Landscape
      'xl': '1440px',  // Desktop Wide
    },

    extend: {
      // 2.1. TOKENS CROMÁTICOS SEMÂNTICOS (Valores estritos do DDSM)
      colors: {
        transparent: 'transparent',
        current: 'currentColor',
        surface: {
          base: '#FFFFFF',       // Fundos de Cards, Modais, Inputs
          sunken: '#F4F6F8',     // (color-neutral-light) Fundo geral do App/Dashboard
          elevated: '#FFFFFF',   // Fundo de Dropdowns
        },
        brand: {
          primary: '#0D2538',    // (color-primary-dark) Header, Navegação, Textos H1
          hover: '#081622',      // Inferência para interação (-10% lightness)
        },
        feedback: {
          success: '#4DBBBC',    // (color-success-teal) Progresso
          danger: '#FF4C4C',     // (color-danger) Transferências Suspeitas, Alertas Críticos
          warning: '#FFC107',    // (color-warning) Divergências
        },
        ui: {
          border: '#AAB2BB',     // (color-neutral-medium) Bordas de input, divisórias
          placeholder: '#AAB2BB',// Textos inativos ou dicas
          muted: '#6B7280',      // Inferência para textos secundários para garantir contraste AAA
        }
      },

      // 2.2. TOKENS DE ESPAÇAMENTO E DIMENSÃO (Grid 8px Base)
      spacing: {
        '0': '0px',
        'px': '1px',
        'xs': '0.25rem',   // 4px  - Gaps internos de micro-componentes
        'sm': '0.5rem',    // 8px  - Paddings de badges e listas
        'md': '1rem',      // 16px - Padding horizontal padrão de botões e cards
        'lg': '1.5rem',    // 24px - Margens de segurança do container mobile (Safe Area)
        'xl': '2rem',      // 32px - Respiro entre blocos organizacionais (Dashboard)
        '2xl': '3rem',     // 48px - Margem superior/inferior de seções principais
        'btn': '2.75rem',  // 44px - Touch Target mínimo (Acessibilidade WCAG AAA)
      },

      // 2.3. TOKENS TIPOGRÁFICOS (Famílias e Escala Calculada)
      fontFamily: {
        heading: ['Lora', ...defaultTheme.fontFamily.serif],
        body: ['"Open Sans"', ...defaultTheme.fontFamily.sans],
      },
      fontSize: {
        'xs': ['0.625rem', { lineHeight: '1.4', letterSpacing: '0.01em' }],  // 10px - Microcopy
        'sm': ['0.8125rem', { lineHeight: '1.4', letterSpacing: '0' }],      // 13px - Metadados
        'base': ['1rem', { lineHeight: '1.5', letterSpacing: '0' }],         // 16px - Body primário
        'lg': ['1.25rem', { lineHeight: '1.4', letterSpacing: '-0.01em' }],  // 20px - Subtítulos
        'xl': ['1.5625rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }],// 25px - Títulos H1 (Lora)
      },

      // 2.4. TOKENS DE ELEVAÇÃO (Z-Index e Shadows)
      zIndex: {
        'drawer': '40',    // Sidebar de navegação principal
        'overlay': '50',   // Fundo escuro atrás de modais
        'modal': '60',     // O Modal de "Transferência Suspeita"
        'toast': '70',     // Notificações flutuantes de fraude
      },
      boxShadow: {
        'card': '0px 2px 4px -1px rgba(13, 37, 56, 0.06)',
        'dropdown': '0px 4px 6px -1px rgba(13, 37, 56, 0.1)',
        'modal': '0px 10px 25px -5px rgba(13, 37, 56, 0.25)',
        'focus': '0 0 0 2px #4DBBBC', // Foco acessível com a cor success-teal
      },

      // 2.5. BORDAS E GEOMETRIA
      borderRadius: {
        'sm': '0.25rem',   // 4px  - Checkboxes, Badges
        'md': '0.5rem',    // 8px  - Inputs, Cards de Dados, Modais
        'lg': '0.75rem',   // 12px - Elementos maiores de layout
        'full': '9999px',  // Pílulas, Botões de SSO circulares
      },
    },
  },

  // 3. PLUGINS E VARIANTES DE ACESSIBILIDADE E ESTADOS
  plugins: [
    function ({ addVariant }) {
      addVariant('aria-invalid', '&[aria-invalid="true"]');
      addVariant('aria-expanded', '&[aria-expanded="true"]');
      addVariant('aria-disabled', '&[aria-disabled="true"]');
      addVariant('data-active', '&[data-state="active"]');
    }
  ],
};
