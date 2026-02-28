// apps/mobile/src/shared/theme/theme.ts

import { configureFonts, MD3LightTheme } from "react-native-paper";
import { colors, fontFamily, fontWeight } from "./token";

export const appTheme = {
  ...MD3LightTheme,

  fonts: configureFonts({
    config: {
      fontFamily: fontFamily.regular,
    },
  }),
  // Paper multiplica roundness internamente:
  // Buttons: roundness * 5, Chips: roundness * 2, etc.
  // Con 4: botones=20, chips=8, inputs=4 → buen balance
  roundness: 4,

  colors: {
    ...MD3LightTheme.colors, // Red de seguridad: los 29 roles con defaults

    // ── GRUPO 1: ESENCIALES (90% de tu app) ──────────

    // Primary: botones contained, FABs, checkbox, switch, progress
    primary: colors.primary,
    onPrimary: colors.textInverse,

    // Primary Container: chips seleccionados, badges, FAB
    primaryContainer: colors.primaryLight,
    onPrimaryContainer: colors.primaryDark,

    // Secondary: filter chips, botones tonal
    secondary: colors.secondary,
    onSecondary: colors.textInverse,
    secondaryContainer: colors.secondaryLight,
    onSecondaryContainer: colors.secondaryDark,

    // Surface: fondo de Cards, Dialogs, Menus
    surface: colors.surface,
    onSurface: colors.textPrimary,

    // Surface Variant: inputs inactivos, toggles, fondos de sección
    surfaceVariant: colors.surfaceVariant,
    onSurfaceVariant: colors.textSecondary,

    // Background: fondo base de toda la app
    background: colors.background,
    onBackground: colors.textPrimary,

    // Error: validaciones, HelperText type="error"
    error: colors.error,
    onError: colors.textInverse,
    errorContainer: colors.errorLight,
    onErrorContainer: colors.error,

    // Outline: bordes de TextInput outlined, dividers
    outline: colors.border,
    outlineVariant: colors.border,

    // ── GRUPO 2: HEREDADOS (dejar defaults por ahora) ─
    // tertiary, inverseSurface, surfaceDisabled, shadow,
    // scrim, backdrop, elevation → MD3LightTheme se encarga
  },
};

export type AppTheme = typeof appTheme;
