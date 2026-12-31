import createCache from '@emotion/cache'
import { CacheProvider } from '@emotion/react'
import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { theme } from '#/theme'

export function Providers({ children }: { children: ReactNode }) {
  const [cache] = useState(() => createCache({ key: 'mui', prepend: true }))

  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </CacheProvider>
  )
}
