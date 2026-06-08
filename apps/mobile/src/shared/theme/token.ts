// REGLA DE ORO: Este archivo NO importa NADA externo.
// Solo valores primitivos. Portable a cualquier librería UI.

// ── COLORES ──────────────────────────────────────────────

export const colors = {
  // Paleta de marca (inspirada en el padel)
  primary: "#ff8400", // Verde cancha
  primaryLight: "#FFB866", // Fondos sutiles, chips, badges
  primaryDark: "#CC6A00", // Texto sobre fondo claro

  secondary: "#FF5C00", // Naranja pelota - call-to-actions
  secondaryLight: "#FF8A40", // Fondos de tags, alertas informativas
  secondaryDark: "#CC4A00", // Texto de enlace secundario

  // Neutrales (fondos, textos, bordes)
  background: "#FAFAFA",
  surface: "#FFFFFF",
  surfaceVariant: "#F3F4F6",

  textPrimary: "#1C1C1E", // Casi negro (no #000, que cansa la vista)
  textSecondary: "#6B7280",
  textDisabled: "#9CA3AF",
  textInverse: "#FFFFFF", // Texto sobre fondos oscuros

  border: "#E5E7EB",
  borderFocused: "#1B5E20",

  // Semánticos (comunican SIGNIFICADO, no estética)
  error: "#DC2626",
  errorLight: "#FEE2E2",
  success: "#16A34A",
  successLight: "#DCFCE7",
  warning: "#F59E0B",
  warningLight: "#FEF3C7",
} as const;

// ── ESPACIADO (escala de 4px) ────────────────────────────

export const spacing = {
  xs: 4, // Entre ícono y su label
  sm: 8, // Entre elementos de un grupo
  md: 16, // Padding de tarjetas, gap general
  lg: 24, // Entre secciones de una pantalla
  xl: 32, // Margin top de secciones principales
  xxl: 48, // Espaciado entre bloques mayores
} as const;

// ── RADIOS DE BORDE ──────────────────────────────────────

export const borderRadius = {
  none: 0,
  sm: 4, // Chips, badges
  md: 8, // Inputs, botones, tarjetas
  lg: 12, // Modales, bottom sheets
  xl: 16, // Tarjetas destacadas
  full: 9999, // Círculos (avatares, FABs)
} as const;

export const borderWidth = {
  xs: 1,
  sm: 2,
  md: 4,
};

// ── TIPOGRAFÍA ───────────────────────────────────────────

export const fontSize = {
  xs: 12, // Captions, timestamps
  sm: 14, // Labels de formulario
  md: 16, // Body principal (default de lectura)
  lg: 20, // Subtítulos de sección
  xl: 24, // Títulos de pantalla
  xxl: 32, // Títulos hero, puntajes de sets
} as const;

export const fontWeight = {
  regular: "400" as const,
  medium: "500" as const,
  bold: "700" as const,
} as const;

export const fontFamily = {
  regular: "JetBrainsMono-Regular" as const,
  medium: "JetBrainsMono-Medium" as const,
  bold: "JetBrainsMono-Bold" as const,
} as const;

// ── SOMBRAS (CSS boxShadow syntax) ──────────────────────

export const shadows = {
  none: "none",
  sm: "0px 1px 2px rgba(0, 0, 0, 0.06)", // Elevación sutil
  md: "0px 2px 8px rgba(0, 0, 0, 0.10)", // Tarjetas
  lg: "0px 4px 16px rgba(0, 0, 0, 0.12)", // Modales, sheets
} as const;

// ── ICONS (CSS Icon Size) ──────────────────────
export const iconSize = {
  sm: 18,
  md: 24,
  lg: 28,
};
