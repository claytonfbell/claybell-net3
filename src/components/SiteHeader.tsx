import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import { useRouterState } from '@tanstack/react-router'
import logoUrl from '#/assets/logo-on-dark.svg'
import { AppLink } from '#/components/AppLink'
import { fonts } from '#/theme'

export function SiteHeader() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const isCollection = pathname.startsWith('/keyboards')

  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: (theme) => theme.zIndex.appBar,
        borderBottom: '1px solid',
        borderColor: 'divider',
        backgroundColor: 'rgba(11, 14, 16, 0.86)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          height: { xs: 68, md: 80 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 3,
        }}
      >
        <AppLink
          to="/"
          aria-label="Claybell Keyboards — home"
          sx={{
            display: 'inline-flex',
            flexShrink: 0,
            lineHeight: 0,
            borderRadius: 1,
            '&:focus-visible': {
              outline: '2px solid',
              outlineColor: 'primary.main',
              outlineOffset: 5,
            },
          }}
        >
          <Box
            component="img"
            src={logoUrl}
            alt="Claybell"
            width={156}
            height={52}
            sx={{
              display: 'block',
              width: { xs: 124, sm: 150 },
              height: 'auto',
            }}
          />
        </AppLink>

        <AppLink
          to="/keyboards"
          sx={{
            position: 'relative',
            py: 1,
            fontFamily: fonts.mono,
            fontSize: '0.72rem',
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: isCollection ? 'text.primary' : 'text.secondary',
            transition: 'color 160ms ease',
            '&::after': {
              content: '""',
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 2,
              height: '1px',
              backgroundColor: 'primary.main',
              transform: isCollection ? 'scaleX(1)' : 'scaleX(0)',
              transformOrigin: 'left',
              transition: 'transform 180ms ease',
            },
            '&:hover': {
              color: 'text.primary',
              '&::after': {
                transform: 'scaleX(1)',
              },
            },
            '&:focus-visible': {
              outline: '2px solid',
              outlineColor: 'primary.main',
              outlineOffset: 4,
              borderRadius: 0.5,
            },
          }}
        >
          Collection
        </AppLink>
      </Container>
    </Box>
  )
}
