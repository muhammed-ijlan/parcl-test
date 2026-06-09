import { createTheme as createMuiTheme, Theme } from '@mui/material/styles'

import typography from './typography'
import paletteBase from './palette-base'
import paletteLight from './palette-light'
import paletteDark from './palette-dark'
import shadows from './shadows'

export const createAppTheme = (darkMode?: boolean): Theme => {
  const palette = darkMode ? { ...paletteBase, ...paletteDark } : { ...paletteBase, ...paletteLight }
  return createMuiTheme({
    palette,
    typography,
    shadows,
    components: {
      MuiCssBaseline: {
        styleOverrides: `
          *, *::before, *::after {
            transition:
              background-color 0.3s ease,
              color 0.25s ease,
              border-color 0.3s ease,
              box-shadow 0.3s ease;
          }
        `,
      },
    },
  })
}

const theme = createAppTheme(false)

export { paletteBase, paletteLight, paletteDark, typography, shadows }
export default theme
