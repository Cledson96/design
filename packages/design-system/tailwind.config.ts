import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}", "./src/**/*.stories.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      fontSize: {
        "heading-1": ["61px", { lineHeight: "1.2", letterSpacing: "0" }],
        "heading-2": ["49px", { lineHeight: "1.2", letterSpacing: "0" }],
        "heading-3": ["39px", { lineHeight: "1.2", letterSpacing: "0" }],
        "heading-4": ["31px", { lineHeight: "1.2", letterSpacing: "0" }],
        "heading-5": ["25px", { lineHeight: "1.2", letterSpacing: "0" }],
        "heading-6": ["20px", { lineHeight: "1.2", letterSpacing: "0" }],
        "body-1": ["16px", { lineHeight: "1.2", letterSpacing: "0" }],
        "body-2": ["13px", { lineHeight: "1.2", letterSpacing: "0" }],
        "caption-1": ["10px", { lineHeight: "1.2", letterSpacing: "0" }],
      },
      spacing: {
        1: "var(--spacing-1)",
        2: "var(--spacing-2)",
        3: "var(--spacing-3)",
        4: "var(--spacing-4)",
        5: "var(--spacing-5)",
        6: "var(--spacing-6)",
        7: "var(--spacing-7)",
        8: "var(--spacing-8)",
        10: "var(--spacing-10)",
        12: "var(--spacing-12)",
        14: "var(--spacing-14)",
        16: "var(--spacing-16)",
        20: "var(--spacing-20)",
        24: "var(--spacing-24)",
      },
      colors: {
        neutral: {
          50: "var(--neutral-50)",
          100: "var(--neutral-100)",
          200: "var(--neutral-200)",
          300: "var(--neutral-300)",
          400: "var(--neutral-400)",
          500: "var(--neutral-500)",
          600: "var(--neutral-600)",
          700: "var(--neutral-700)",
          800: "var(--neutral-800)",
          900: "var(--neutral-900)",
        },
        brand: {
          primary: {
            50: "var(--brand-primary-50)",
            100: "var(--brand-primary-100)",
            200: "var(--brand-primary-200)",
            300: "var(--brand-primary-300)",
            400: "var(--brand-primary-400)",
            500: "var(--brand-primary-500)",
            600: "var(--brand-primary-600)",
            700: "var(--brand-primary-700)",
            800: "var(--brand-primary-800)",
            900: "var(--brand-primary-900)",
          },
          secondary: {
            50: "var(--brand-secondary-50)",
            100: "var(--brand-secondary-100)",
            200: "var(--brand-secondary-200)",
            300: "var(--brand-secondary-300)",
            400: "var(--brand-secondary-400)",
            500: "var(--brand-secondary-500)",
            600: "var(--brand-secondary-600)",
            700: "var(--brand-secondary-700)",
            800: "var(--brand-secondary-800)",
            900: "var(--brand-secondary-900)",
          },
        },
        feedback: {
          green: {
            50: "var(--feedback-green-50)",
            500: "var(--feedback-green-500)",
            900: "var(--feedback-green-900)",
          },
          red: {
            50: "var(--feedback-red-50)",
            500: "var(--feedback-red-500)",
            900: "var(--feedback-red-900)",
          },
          yellow: {
            50: "var(--feedback-yellow-50)",
            500: "var(--feedback-yellow-500)",
            900: "var(--feedback-yellow-900)",
          },
          blue: {
            50: "var(--feedback-blue-50)",
            500: "var(--feedback-blue-500)",
            900: "var(--feedback-blue-900)",
          },
          orange: {
            50: "var(--feedback-orange-50)",
            500: "var(--feedback-orange-500)",
            900: "var(--feedback-orange-900)",
          },
        },
        text: {
          dark: "var(--text-dark)",
          soft: "var(--text-soft)",
          light: "var(--text-light)",
          disabled: "var(--text-disabled)",
          link: {
            default: "var(--text-link-default)",
            hover: "var(--text-link-hover)",
          },
        },
        border: {
          DEFAULT: "var(--border)",
          regular: "var(--border-regular)",
          disabled: "var(--border-disabled)",
        },
        background: {
          DEFAULT: "var(--background)",
          white: "var(--background-white)",
          grey: "var(--background-grey)",
          opacities: "var(--background-opacities)",
        },
        button: {
          brand: {
            default: "var(--button-brand-default)",
            hoverActive: "var(--button-brand-hover-active)",
            disabled: "var(--button-brand-disabled)",
          },
          secondary: {
            default: "var(--button-secondary-default)",
            hoverActive: "var(--button-secondary-hover-active)",
            disabled: "var(--button-secondary-disabled)",
          },
          neutral: {
            default: "var(--button-neutral-default)",
            hoverActive: "var(--button-neutral-hover-active)",
            disabled: "var(--button-neutral-disabled)",
          },
          destructive: {
            default: "var(--button-destructive-default)",
            hoverActive: "var(--button-destructive-hover-active)",
            disabled: "var(--button-destructive-disabled)",
          },
        },
        input: "var(--input)",
        ring: "var(--ring)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
      },
      boxShadow: {
        xs: "var(--shadow-xs)",
        sm: "var(--shadow-s)",
        md: "var(--shadow-m)",
        lg: "var(--shadow-l)",
        xl: "var(--shadow-xl)",
        focus: "var(--shadow-focus)",
        "focus-error": "var(--shadow-focus-error)",
      },
      borderRadius: {
        sm: "var(--radius-md)",
        md: "var(--radius-xl)",
        lg: "var(--radius-2xl)",
        xl: "var(--radius-3xl)",
        full: "var(--radius-full)",
      },
    },
  },
  plugins: [],
};

export default config;
