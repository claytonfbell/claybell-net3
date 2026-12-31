import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Link as RouterLink, createFileRoute } from '@tanstack/react-router'
import { AppLink } from '#/components/AppLink'
import { Picture } from '#/components/Picture'
import { featuredKeyboards, keyboards, photographCount } from '#/data/keyboards'
import type { Keyboard } from '#/data/keyboards'
import { colors, fonts } from '#/theme'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Claybell Keyboards — Keys, cases & the space between' },
      {
        name: 'description',
        content:
          'A personal archive of custom mechanical keyboards, photographed at the workbench.',
      },
      {
        property: 'og:title',
        content: 'Claybell Keyboards — Keys, cases & the space between',
      },
      {
        property: 'og:description',
        content:
          'A personal archive of custom mechanical keyboards, photographed at the workbench.',
      },
      {
        property: 'og:image',
        content: 'https://claybell.net/images/keyboards/copper1-960.jpg',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
  component: Home,
})

function FeatureCard({ keyboard }: { keyboard: Keyboard }) {
  const meta = [keyboard.layout, keyboard.material].filter(Boolean).join(' · ')

  return (
    <AppLink
      to="/keyboards/$slug"
      params={{ slug: keyboard.slug }}
      sx={{
        position: 'relative',
        display: 'block',
        aspectRatio: '4 / 3',
        overflow: 'hidden',
        border: '1px solid',
        borderColor: 'divider',
        backgroundColor: 'background.paper',
        color: 'inherit',
        '&:hover .feature-image img': {
          transform: 'scale(1.035)',
        },
        '&:focus-visible': {
          outline: '2px solid',
          outlineColor: 'primary.main',
          outlineOffset: 5,
        },
      }}
    >
      <Picture
        imageKey={keyboard.photos[0].image}
        alt={keyboard.photos[0].alt}
        sizes="(min-width: 900px) 31vw, 100vw"
        fill
        sx={{
          '& img': {
            transition: 'transform 700ms cubic-bezier(0.2, 0.7, 0.2, 1)',
          },
        }}
      />
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(5, 8, 10, 0.08) 0%, rgba(5, 8, 10, 0.12) 42%, rgba(5, 8, 10, 0.88) 100%)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          p: { xs: 2.25, md: 2.75 },
        }}
      >
        <Typography
          variant="overline"
          sx={{
            display: 'block',
            mb: 0.75,
            color: 'rgba(243, 239, 230, 0.72)',
            fontSize: '0.62rem',
            letterSpacing: '0.12em',
          }}
        >
          {meta || 'Custom build'}
        </Typography>
        <Typography
          component="h3"
          variant="h3"
          sx={{
            color: colors.ink,
            fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)',
          }}
        >
          {keyboard.name}
        </Typography>
      </Box>
    </AppLink>
  )
}

function Home() {
  return (
    <Box component="main" id="main-content">
      <Box
        component="section"
        sx={{ pt: { xs: 5.5, md: 9 }, pb: { xs: 6, md: 8 } }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                lg: 'minmax(0, 1.04fr) minmax(0, 0.96fr)',
              },
              gap: { xs: 6, md: 8, lg: 9 },
              alignItems: 'center',
            }}
          >
            <Box>
              <Typography
                component="h1"
                variant="h1"
                sx={{
                  fontSize: 'clamp(3.25rem, 7vw, 6.9rem)',
                  maxWidth: '11ch',
                }}
              >
                Keys, cases{' '}
                <Box component="span" sx={{ color: '#566168' }}>
                  &amp;
                </Box>{' '}
                the space between.
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  mt: { xs: 3.5, md: 4.5 },
                  maxWidth: '36ch',
                  color: 'text.secondary',
                  fontSize: { xs: '1rem', md: '1.075rem' },
                }}
              >
                A personal archive of custom mechanical keyboards.
              </Typography>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={{ xs: 2.25, sm: 3 }}
                sx={{
                  mt: 4.5,
                  alignItems: { xs: 'stretch', sm: 'center' },
                }}
              >
                <Button
                  component={RouterLink}
                  to="/keyboards"
                  variant="contained"
                  endIcon={<ArrowOutwardRounded />}
                >
                  Browse the collection
                </Button>
                <Typography
                  sx={{
                    fontFamily: fonts.mono,
                    fontSize: '0.65rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'text.secondary',
                  }}
                >
                  {keyboards.length} boards · {photographCount} photographs
                </Typography>
              </Stack>
            </Box>

            <Box
              sx={{
                position: 'relative',
                pl: { lg: 4 },
                pb: { lg: 5 },
                pr: { lg: 1 },
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  aspectRatio: '4 / 3',
                  overflow: 'hidden',
                  border: '1px solid',
                  borderColor: 'divider',
                  backgroundColor: 'background.paper',
                  boxShadow: '0 34px 80px rgba(0, 0, 0, 0.38)',
                }}
              >
                <Picture
                  imageKey="copper1"
                  alt="A copper keyboard plate with colourful 1976 keycaps, illuminated by rainbow backlighting."
                  sizes="(min-width: 1200px) 44vw, 100vw"
                  priority
                  fill
                />
              </Box>

              <Box
                sx={{
                  display: { xs: 'none', lg: 'block' },
                  position: 'absolute',
                  left: 0,
                  bottom: 0,
                  width: '31%',
                  aspectRatio: '1 / 1',
                  overflow: 'hidden',
                  border: '1px solid',
                  borderColor: 'divider',
                  backgroundColor: 'background.paper',
                  boxShadow: '0 24px 60px rgba(0, 0, 0, 0.55)',
                }}
              >
                <Picture
                  imageKey="melgeek-robin-egg-blue"
                  alt="A robin’s-egg blue 60% keyboard with cream keycaps and a mint-green coiled cable."
                  sizes="16vw"
                  fill
                />
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      <Box
        component="section"
        id="selected"
        sx={{ pt: { xs: 3, md: 5 }, scrollMarginTop: '96px' }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              columnGap: 4,
              rowGap: 2,
              mb: { xs: 3, md: 4 },
            }}
          >
            <Typography
              component="h2"
              variant="h2"
              sx={{ fontSize: 'clamp(2.3rem, 4.6vw, 4.2rem)' }}
            >
              Selected boards
            </Typography>
            <AppLink
              to="/keyboards"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                pb: 0.75,
                fontFamily: fonts.mono,
                fontSize: '0.72rem',
                fontWeight: 500,
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                color: 'text.primary',
                borderBottom: '1px solid',
                borderColor: 'divider',
                transition: 'border-color 160ms ease, color 160ms ease',
                '&:hover': {
                  color: 'primary.main',
                  borderColor: 'primary.main',
                },
                '&:focus-visible': {
                  outline: '2px solid',
                  outlineColor: 'primary.main',
                  outlineOffset: 4,
                },
              }}
            >
              View all {keyboards.length}
              <ArrowOutwardRounded sx={{ fontSize: 17 }} />
            </AppLink>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                md: 'repeat(3, minmax(0, 1fr))',
              },
              gap: { xs: 2, md: 2.5 },
            }}
          >
            {featuredKeyboards.map((keyboard) => (
              <FeatureCard key={keyboard.slug} keyboard={keyboard} />
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  )
}
