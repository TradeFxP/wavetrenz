// Central Theme Configuration
// All colors can be changed from this single file

export const theme = {
  // Primary Colors
  primary: {
    DEFAULT: '#1b2159',  // Main heading color
    dark: '#0f1338',
    light: '#2a3171',
  },
  
  secondary: {
    DEFAULT: '#cb1337',  // Icons, buttons, accents
    dark: '#a00f2c',
    light: '#ef0d33',
  },
  
  // Background Colors
  background: {
    DEFAULT: '#ffffff',  // White background
    light: '#f9fafb',
    accent: 'rgba(239, 13, 51, 0.15)',  // Light red background
    overlay: 'rgba(27, 33, 89, 0.05)',
  },
  
  // Text Colors
  text: {
    DEFAULT: '#000000',  // Black text
    primary: '#1b2159',  // Primary text color
    secondary: '#4b5563',
    light: '#6b7280',
    white: '#ffffff',
  },
}

// CSS Variables Export
export const cssVariables = `
  --color-primary: ${theme.primary.DEFAULT};
  --color-primary-dark: ${theme.primary.dark};
  --color-primary-light: ${theme.primary.light};
  
  --color-secondary: ${theme.secondary.DEFAULT};
  --color-secondary-dark: ${theme.secondary.dark};
  --color-secondary-light: ${theme.secondary.light};
  
  --color-bg: ${theme.background.DEFAULT};
  --color-bg-light: ${theme.background.light};
  --color-bg-accent: ${theme.background.accent};
  --color-bg-overlay: ${theme.background.overlay};
  
  --color-text: ${theme.text.DEFAULT};
  --color-text-primary: ${theme.text.primary};
  --color-text-secondary: ${theme.text.secondary};
  --color-text-light: ${theme.text.light};
  --color-text-white: ${theme.text.white};
`

export default theme
