import { PaletteOptions } from '@mui/material'

const paletteLight: PaletteOptions = {
  mode: 'light',
  background: {
    default: '#f2f5f7',
    paper: '#ffffff',
  },
  text: {
    primary: '#173039',   // brand dark — high contrast on white
    secondary: '#4a6572', // medium teal-grey — readable secondary text
    disabled: '#9aabaf',
  },
  divider: 'rgba(23, 48, 57, 0.12)',
}

export default paletteLight
