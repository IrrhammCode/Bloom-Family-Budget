/** @type {const} */
const themeColors = {
  // === Core Colors ===
  primary: { light: '#6B8E78', dark: '#8FAE8B' },       // Sage Mint (Premium)
  secondary: { light: '#B8A5A3', dark: '#A69090' },     // Dusty Rose
  background: { light: '#FDFCF8', dark: '#1A1A1E' },    // Warm Off-White (Matched Splash)
  surface: { light: '#FFFFFF', dark: '#2C2C2E' },       // White cards
  foreground: { light: '#4A4A4A', dark: '#F5F5F5' },    // Warm Charcoal text
  muted: { light: '#8B8B8B', dark: '#A1A1AA' },         // Soft Gray
  border: { light: '#E8E4E0', dark: '#3F3F46' },        // Soft Beige-Gray

  // === Status Colors ===
  success: { light: '#6B8E78', dark: '#8FC08F' },       // Sage Mint
  warning: { light: '#E8D5B7', dark: '#F0D58C' },       // Warm Cream/Gold
  error: { light: '#D68585', dark: '#E57373' },         // Muted Rose

  // === Category Colors (for missions) ===
  accent: { light: '#C49872', dark: '#E6B89C' },        // Soft Latte Bronze
  accentReno: { light: '#A9BFAF', dark: '#6B8E78' },    // Muted Eucalyptus
  accentBills: { light: '#B8A5A3', dark: '#B08FB5' },   // Dusty Rose
  accentFood: { light: '#6B8E78', dark: '#8FAE8B' },    // Sage Mint
};

module.exports = { themeColors };
