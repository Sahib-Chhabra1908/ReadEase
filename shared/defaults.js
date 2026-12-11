/* Shared by the popup and the content script. Add new fonts or themes here. */

const READEASE_DEFAULTS = {
  enabled: true,
  font: "lexend", // key of READEASE_FONTS
  letterSpacing: 0.05, // em
  wordSpacing: 0.15, // em
  lineHeight: 1.7, // unitless
  maxWidth: 0, // in characters, 0 = no limit
  theme: "cream", // key of READEASE_THEMES
  ruler: false,
  rulerHeight: 48, // px
  disabledSites: [], // hostnames where ReadEase stays off
};

const READEASE_FONTS = {
  default: { label: "Site font", family: null },
  lexend: { label: "Lexend", family: '"ReadEase Lexend"' },
  atkinson: { label: "Atkinson Hyperlegible", family: '"ReadEase Atkinson"' },
  opendyslexic: { label: "OpenDyslexic", family: '"ReadEase OpenDyslexic"' },
};

const READEASE_THEMES = {
  none: { label: "Original", bg: null, fg: null, link: null },
  cream: { label: "Cream", bg: "#FAF3E0", fg: "#2B2B2B", link: "#1A4E8A" },
  blue: { label: "Pale blue", bg: "#E6F0F8", fg: "#1B2B3A", link: "#0B4F8A" },
  mint: { label: "Mint", bg: "#E5F3EA", fg: "#1E2D25", link: "#0F5C3A" },
  rose: { label: "Rose", bg: "#FBE9E7", fg: "#33201F", link: "#8A2B3E" },
  night: { label: "Night", bg: "#1E2328", fg: "#E8E4D8", link: "#8CC4FF" },
};
