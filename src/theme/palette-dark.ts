import { PaletteOptions } from '@mui/material'

const paletteDark: PaletteOptions = {
  mode: 'dark',
  background: {
    default: '#111b22',  // deep navy-dark — base page
    paper: '#182530',    // slightly lighter navy — cards, surfaces
  },
  text: {
    primary: '#dde8ef',   // light cool-grey — readable on dark bg
    secondary: '#7a9aaa', // medium cool-grey — clear hierarchy
    disabled: '#3d5a68',
  },
  divider: 'rgba(221, 232, 239, 0.1)',
}

export default paletteDark
