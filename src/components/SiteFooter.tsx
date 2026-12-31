import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import logoUrl from '#/assets/logo-on-dark.svg'
import { fonts } from '#/theme'

export function SiteFooter() {
  return (
    <Box
      component="footer"
      sx={{
        mt: { xs: 8, md: 12 },
        borderTop: '1px solid',
        borderColor: 'divider',
        backgroundColor: 'rgba(8, 10, 12, 0.5)',
      }}
    >
      <Container maxWidth="xl" sx={{ py: { xs: 5, md: 6 } }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            gap: 3,
          }}
        >
          <Box
            component="img"
            src={logoUrl}
            alt="Claybell"
            width={126}
            height={42}
            sx={{ display: 'block', width: 126, height: 'auto' }}
          />

          <Box>
            <Typography
              sx={{
                fontFamily: fonts.mono,
                fontSize: '0.65rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'text.primary',
              }}
            >
              Collected by Claybell
            </Typography>
            <Typography
              sx={{
                mt: 0.5,
                fontFamily: fonts.mono,
                fontSize: '0.65rem',
                letterSpacing: '0.06em',
                color: 'text.secondary',
              }}
            >
              No trackers. No cookies.
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            mt: { xs: 4, md: 5 },
            pt: 2.5,
            borderTop: '1px solid',
            borderColor: 'divider',
            fontFamily: fonts.mono,
            fontSize: '0.65rem',
            letterSpacing: '0.06em',
            color: 'text.secondary',
            textTransform: 'uppercase',
          }}
        >
          © 2026 Claybell Keyboards
        </Box>
      </Container>
    </Box>
  )
}
