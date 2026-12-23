import { createTheme, alpha, type Theme } from "@mui/material/styles";

/** "Sabuj Ledger" tokens, matching the approved mockups. */
export const tokens = {
  green: "#0B5D46",
  greenDark: "#08402F",
  marigold: "#E8A317",
  ink: "#10231C",
  inkRaised: "#1A3329",
  inkBorder: "#2A4A3D",
  inkText: "#C7D6CF",
  inkMuted: "#8FA89C",
  paper: "#F4F5F2",
  text: "#15211C",
  muted: "#55615B",
  border: "#DDE2DE",
  rowLine: "#EEF1EF",
  inputBorder: "#C9D2CC",
};

/** Status chip colours (background / text), as in the mockups. */
export const CHIP = {
  ok: { bg: "#E3F0EA", fg: "#0B5D46" },
  warning: { bg: "#FBEFD9", fg: "#8A5200" },
  error: { bg: "#FDECEA", fg: "#B42318" },
  info: { bg: "#E6EEFF", fg: "#1D4ED8" },
  muted: { bg: "#EEF1EF", fg: "#55615B" },
} as const;

const heading = '"Manrope", "Hind Siliguri", sans-serif';

/** The four shadow steps from DESIGN.md (Ink-tinted, never grey). */
export const SHADOW = {
  rest: "0 1px 2px rgba(16,35,28,0.06), 0 4px 12px rgba(16,35,28,0.05)",
  raised: "0 2px 4px rgba(16,35,28,0.08), 0 10px 24px rgba(16,35,28,0.08)",
  overlay: "0 8px 16px rgba(16,35,28,0.10), 0 24px 48px rgba(16,35,28,0.14)",
  button: "0 1px 2px rgba(11,93,70,0.25)",
};

// MUI elevations → our steps: 1–7 rest/raised (menus, popovers use 8), 8–15 raised, 16+ overlay (drawers 16, dialogs 24).
const shadows = Array.from({ length: 25 }, (_, i) =>
  i === 0 ? "none" : i < 4 ? SHADOW.rest : i < 16 ? SHADOW.raised : SHADOW.overlay,
) as unknown as Theme["shadows"];

// Surfaces inside a dialog or another card stay flat: one lift per layer.
const NESTED = ".MuiDialog-paper &, .MuiCard-root &";

export const theme = createTheme({
  shadows,
  palette: {
    primary: { main: tokens.green, dark: tokens.greenDark, light: "#2F7D64", contrastText: "#fff" },
    secondary: { main: tokens.marigold, contrastText: tokens.ink },
    success: { main: CHIP.ok.fg },
    warning: { main: "#B26A00" },
    error: { main: CHIP.error.fg },
    info: { main: CHIP.info.fg },
    text: { primary: tokens.text, secondary: tokens.muted },
    divider: tokens.border,
    background: { default: tokens.paper, paper: "#ffffff" },
  },
  typography: {
    fontFamily: '"Hind Siliguri", "Helvetica", "Arial", sans-serif',
    h1: { fontFamily: heading, fontWeight: 800 },
    h2: { fontFamily: heading, fontWeight: 800 },
    h3: { fontFamily: heading, fontWeight: 800 },
    h4: { fontFamily: heading, fontWeight: 800, letterSpacing: "-0.01em" },
    h5: { fontFamily: heading, fontWeight: 700 },
    h6: { fontFamily: heading, fontWeight: 700 },
    subtitle2: { fontWeight: 600 },
    button: { fontWeight: 600 },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: "none", borderRadius: 10, minHeight: 40 },
        outlined: { borderColor: tokens.inputBorder },
        // one gentle lift at every state instead of MUI's growing elevation
        contained: { boxShadow: SHADOW.button, "&:hover, &:active, &.Mui-focusVisible": { boxShadow: SHADOW.button } },
      },
    },
    MuiTextField: {
      defaultProps: { variant: "outlined", fullWidth: true },
    },
    MuiOutlinedInput: {
      styleOverrides: { root: { borderRadius: 10 }, notchedOutline: { borderColor: tokens.inputBorder } },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { backgroundImage: "none" }, outlined: { borderColor: tokens.border } },
    },
    MuiCard: {
      defaultProps: { variant: "outlined" },
      styleOverrides: {
        root: {
          borderRadius: 14,
          borderColor: tokens.border,
          boxShadow: SHADOW.rest,
          transition: "box-shadow .2s",
          "&:has(.MuiCardActionArea-root):hover": { boxShadow: SHADOW.raised },
          [NESTED]: { boxShadow: "none" },
        },
      },
    },
    MuiTableContainer: {
      styleOverrides: { root: { border: `1px solid ${tokens.border}`, borderRadius: 14, backgroundColor: "#fff", boxShadow: SHADOW.rest, [NESTED]: { boxShadow: "none" } } },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          "& .MuiTableCell-head": {
            color: tokens.muted,
            fontSize: 12,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.04em",
            borderBottomColor: tokens.border,
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: { root: { borderColor: tokens.rowLine } },
    },
    MuiTableRow: {
      styleOverrides: { root: { "&.MuiTableRow-hover:hover": { backgroundColor: alpha(tokens.green, 0.03) } } },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600, borderRadius: 999 },
        // tinted chips like the mockups instead of solid fills
        colorSuccess: { backgroundColor: CHIP.ok.bg, color: CHIP.ok.fg },
        colorWarning: { backgroundColor: CHIP.warning.bg, color: CHIP.warning.fg },
        colorError: { backgroundColor: CHIP.error.bg, color: CHIP.error.fg },
        colorInfo: { backgroundColor: CHIP.info.bg, color: CHIP.info.fg },
      },
    },
    MuiDialog: {
      styleOverrides: { paper: { borderRadius: 14 } },
    },
    MuiDialogTitle: {
      styleOverrides: { root: { fontFamily: heading, fontWeight: 700, fontSize: 18 } },
    },
  },
});

/** Invoice status → palette colour key + label. */
export const INVOICE_STATUS: Record<string, { color: "warning" | "success" | "info" | "error"; label: string }> = {
  PENDING: { color: "warning", label: "Pending" },
  PAID: { color: "success", label: "Paid" },
  PARTIALLY_PAID: { color: "info", label: "Partial" },
  OVERDUE: { color: "error", label: "Overdue" },
};
