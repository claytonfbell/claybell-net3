import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from '@tanstack/react-router'
import { colors, fonts } from '#/theme'

export function NotFoundPage() {
  return (
    <Box component="main" id="main-content">
      <Container
        maxWidth="xl"
        sx={{
          minHeight: { xs: '62vh', md: '66vh' },
          display: 'flex',
          alignItems: 'center',
          py: { xs: 8, md: 12 },
        }}
      >
        <Box sx={{ maxWidth: 880 }}>
          <Typography
            variant="overline"
            sx={{ color: 'primary.main', display: 'block', mb: 2.5 }}
          >
            404
          </Typography>
          <Typography
            component="h1"
            variant="h1"
            sx={{
              fontSize: 'clamp(3.4rem, 9vw, 8.5rem)',
              color: colors.ink,
            }}
          >
            Nothing in
            <Box component="span" sx={{ display: 'block', color: '#4c555b' }}>
              this slot.
            </Box>
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: 'text.secondary', maxWidth: '48ch', mt: 4, mb: 4 }}
          >
            This page isn’t part of the archive.
          </Typography>
          <Button
            component={RouterLink}
            to="/keyboards"
            variant="contained"
            endIcon={<ArrowOutwardRounded />}
            sx={{ fontFamily: fonts.mono }}
          >
            Browse the collection
          </Button>
        </Box>
      </Container>
    </Box>
  )
}
