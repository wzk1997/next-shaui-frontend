import tailwindThemeVarDefine from "./themes/tailwind-theme-var-define";
import typography from "./typography";
import tailwindcssTypography from "@tailwindcss/typography";
const config = {
  theme: {
    typography: typography,
    extend: {
      colors: {
        gray: {
          4: "#E2E4E9",
          25: "#fcfcfd",
          50: "#f9fafb",
          100: "#f2f4f7",
          200: "#eaecf0",
          300: "#d0d5dd",
          400: "#98a2b3",
          500: "#667085",
          700: "#475467",
          600: "#344054",
          800: "#1d2939",
          900: "#101828",
        },
        primary: {
          25: "#f0f9ff",
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
          950: "#082f49",
        },
        blue: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
          950: "#172554",
        },
        green: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
          950: "#052e16",
        },
        indigo: {
          25: "#F5F8FF",
          50: "#EEF4FF",
          100: "#E0EAFF",
          200: "#c7d2fe",
          300: "#A4BCFD",
          400: "#8098F9",
          500: "#6366f1",
          600: "#444CE7",
          700: "#4338ca",
          800: "#2D31A6",
          900: "#312e81",
          950: "#1e1b4b",
        },
        ...tailwindThemeVarDefine,
      },
      screens: {
        mobile: "100px",
        "sm-mobile": "375px",
        // => @media (min-width: 100px) { ... }
        tablet: "640px", // 391
        // => @media (min-width: 600px) { ... }
        pc: "769px",
        // => @media (min-width: 769px) { ... }
        bp1000: "1000px",
        lg: "1024px",
        xl: "1280px",
        bp1440: "1440px",
        bp1600: "1600px",
        "2xl": "1536px",
        bp1920: "1920px",
        "2k": "2560px",
        "3xl": "1920px",
        "4xl": "2560px",
        "5xl": "3840px",
        sm: "640px",
        md: "768px",
      },
      boxShadow: {
        "lg-1": "0px 1px 3px 0px var(--shadow-lg-1)",
        "lg-2": "var(--shadow-lg-2)",
        "md-1": "var(--shadow-md-1)",
        "md-2": "var(--shadow-md-2)",
        "sm-2": "var(--shadow-sm-1)",
        "sm-1": "var(--shadow-sm-2)",
        "sm-3":
          "0px 1px 3px 0px var(--shadow-lg-1, rgba(0, 0, 0, 0.05)), 0px 1px 2px -1px var(--shadow-sm-2, rgba(0, 0, 0, 0.10))",
        xs: "0px 1px 2px 0px rgba(16, 24, 40, 0.05)",
        sm: "0px 1px 2px 0px rgba(16, 24, 40, 0.06), 0px 1px 3px 0px rgba(16, 24, 40, 0.10)",
        md: "0px 2px 4px -2px rgba(16, 24, 40, 0.06), 0px 4px 8px -2px rgba(16, 24, 40, 0.10)",
        lg: "0px 4px 6px -2px rgba(16, 24, 40, 0.03), 0px 12px 16px -4px rgba(16, 24, 40, 0.08)",
        xl: "0px 8px 8px -4px rgba(16, 24, 40, 0.03), 0px 20px 24px -4px rgba(16, 24, 40, 0.08)",
        "2xl": "0px 24px 48px -12px rgba(16, 24, 40, 0.18)",
        "3xl": "0px 32px 64px -12px rgba(16, 24, 40, 0.14)",
        "status-indicator-green-shadow":
          "0px 2px 6px 0px var(--color-components-badge-status-light-success-halo), 0px 0px 0px 1px var(--color-components-badge-status-light-border-outer)",
        "status-indicator-warning-shadow":
          "0px 2px 6px 0px var(--color-components-badge-status-light-warning-halo), 0px 0px 0px 1px var(--color-components-badge-status-light-border-outer)",
        "status-indicator-red-shadow":
          "0px 2px 6px 0px var(--color-components-badge-status-light-error-halo), 0px 0px 0px 1px var(--color-components-badge-status-light-border-outer)",
        "status-indicator-blue-shadow":
          "0px 2px 6px 0px var(--color-components-badge-status-light-normal-halo), 0px 0px 0px 1px var(--color-components-badge-status-light-border-outer)",
        "status-indicator-gray-shadow":
          "0px 1px 2px 0px var(--color-components-badge-status-light-disabled-halo), 0px 0px 0px 1px var(--color-components-badge-status-light-border-outer)",
      },
      opacity: {
        2: "0.02",
        8: "0.08",
      },
      fontSize: {
        "2xs": "0.625rem",
      },
      backgroundImage: {
        "chatbot-bg": "var(--color-chatbot-bg)",
        "chat-bubble-bg": "var(--color-chat-bubble-bg)",
        "chat-input-mask": "var(--color-chat-input-mask)",
        "workflow-process-bg": "var(--color-workflow-process-bg)",
        "workflow-run-failed-bg": "var(--color-workflow-run-failed-bg)",
        "workflow-batch-failed-bg": "var(--color-workflow-batch-failed-bg)",
        "mask-top2bottom-gray-50-to-transparent":
          "var(--mask-top2bottom-gray-50-to-transparent)",
        "marketplace-divider-bg": "var(--color-marketplace-divider-bg)",
        "marketplace-plugin-empty": "var(--color-marketplace-plugin-empty)",
        "toast-success-bg": "var(--color-toast-success-bg)",
        "toast-warning-bg": "var(--color-toast-warning-bg)",
        "toast-error-bg": "var(--color-toast-error-bg)",
        "toast-info-bg": "var(--color-toast-info-bg)",
        "app-detail-bg": "var(--color-app-detail-bg)",
        "app-detail-overlay-bg": "var(--color-app-detail-overlay-bg)",
        "dataset-chunk-process-success-bg":
          "var(--color-dataset-chunk-process-success-bg)",
        "dataset-chunk-process-error-bg":
          "var(--color-dataset-chunk-process-error-bg)",
        "dataset-chunk-detail-card-hover-bg":
          "var(--color-dataset-chunk-detail-card-hover-bg)",
        "dataset-child-chunk-expand-btn-bg":
          "var(--color-dataset-child-chunk-expand-btn-bg)",
        "dataset-option-card-blue-gradient":
          "var(--color-dataset-option-card-blue-gradient)",
        "dataset-option-card-purple-gradient":
          "var(--color-dataset-option-card-purple-gradient)",
        "dataset-option-card-orange-gradient":
          "var(--color-dataset-option-card-orange-gradient)",
        "dataset-chunk-list-mask-bg": "var(--color-dataset-chunk-list-mask-bg)",
        "line-divider-bg": "var(--color-line-divider-bg)",
        "dataset-warning-message-bg": "var(--color-dataset-warning-message-bg)",
        "price-premium-badge-background":
          "var(--color-premium-badge-background)",
        "premium-yearly-tip-text-background":
          "var(--color-premium-yearly-tip-text-background)",
        "price-premium-text-background": "var(--color-premium-text-background)",
        "price-enterprise-background":
          "var(--color-price-enterprise-background)",
        "grid-mask-background": "var(--color-grid-mask-background)",
      },
      keyframes: {
        "scroll-vertical": {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-50%)" }, // 滚动到一半（因为克隆了一份）
        },
      },
      animation: {
        "spin-slow": "spin 2s linear infinite",
        "scroll-vertical": "scroll-vertical linear infinite",
      },
    },
  },
  plugins: [tailwindcssTypography],
  // https://github.com/tailwindlabs/tailwindcss/discussions/5969
  corePlugins: {
    preflight: false,
  },
};

export default config;
