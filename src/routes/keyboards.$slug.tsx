import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded'
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded'
import ZoomOutMapRounded from '@mui/icons-material/ZoomOutMapRounded'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { createFileRoute, notFound } from '@tanstack/react-router'
import { useState } from 'react'
import { AppLink } from '#/components/AppLink'
import { PhotoLightbox } from '#/components/PhotoLightbox'
import { Picture } from '#/components/Picture'
import {
  getAdjacentKeyboards,
  getKeyboard,
  getKeyboardIndex,
  keyboards,
} from '#/data/keyboards'
import type { Keyboard, KeyboardPhoto } from '#/data/keyboards'
import { getJpegUrl } from '#/images'
import { fonts } from '#/theme'

export const Route = createFileRoute('/keyboards/$slug')({
  loader: ({ params }) => {
    const keyboard = getKeyboard(params.slug)

    if (!keyboard) {
      throw notFound()
    }

    return {
      keyboard,
      index: getKeyboardIndex(keyboard.slug),
      ...getAdjacentKeyboards(keyboard.slug),
    }
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: 'Keyboard — Claybell Keyboards' }],
      }
    }

    const { keyboard } = loaderData
    const image = `https://claybell.net${getJpegUrl(keyboard.photos[0].image, 960)}`

    return {
      meta: [
        { title: `${keyboard.name} — Claybell Keyboards` },
        { name: 'description', content: keyboard.summary },
        {
          property: 'og:title',
          content: `${keyboard.name} — Claybell Keyboards`,
        },
        { property: 'og:description', content: keyboard.summary },
        { property: 'og:image', content: image },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
    }
  },
  component: KeyboardRoute,
})

const pad = (value: number) => String(value).padStart(2, '0')

function KeyboardRoute() {
  const { keyboard, index, previous, next } = Route.useLoaderData()

  return (
    <KeyboardDetail
      key={keyboard.slug}
      keyboard={keyboard}
      index={index}
      previous={previous}
      next={next}
    />
  )
}

function KeyboardDetail({
  keyboard,
  index,
  previous,
  next,
}: {
  keyboard: Keyboard
  index: number
  previous: Keyboard
  next: Keyboard
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const photos = keyboard.photos
  const activePhoto = photos[activeIndex] ?? photos[0]

  const specs = [
    keyboard.layout ? { label: 'Layout', value: keyboard.layout } : null,
    keyboard.material ? { label: 'Case', value: keyboard.material } : null,
    keyboard.keycaps ? { label: 'Keycaps', value: keyboard.keycaps } : null,
    keyboard.switches ? { label: 'Switches', value: keyboard.switches } : null,
    keyboard.pcb ? { label: 'PCB', value: keyboard.pcb } : null,
  ].filter((spec): spec is { label: string; value: string } => spec !== null)

  return (
    <Box component="main" id="main-content">
      <Container maxWidth="xl" sx={{ pt: { xs: 3.5, md: 5.5 } }}>
        <AppLink
          to="/keyboards"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.9,
            fontFamily: fonts.mono,
            fontSize: '0.68rem',
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
            color: 'text.secondary',
            transition: 'color 160ms ease',
            '&:hover': { color: 'text.primary' },
            '&:hover .back-arrow': { transform: 'translateX(-3px)' },
            '&:focus-visible': {
              outline: '2px solid',
              outlineColor: 'primary.main',
              outlineOffset: 4,
            },
          }}
        >
          <ArrowBackRounded
            className="back-arrow"
            sx={{ fontSize: 17, transition: 'transform 160ms ease' }}
          />
          All boards
        </AppLink>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              md: 'minmax(0, 1.35fr) minmax(280px, 0.65fr)',
            },
            gap: { xs: 4, md: 8, lg: 11 },
            alignItems: 'end',
            mt: { xs: 3.5, md: 5 },
          }}
        >
          <Box>
            <Typography
              variant="overline"
              sx={{ display: 'block', color: 'primary.main' }}
            >
              Board {pad(index + 1)} / {pad(keyboards.length)}
            </Typography>
            <Typography
              component="h1"
              variant="h1"
              sx={{
                mt: 2,
                fontSize: 'clamp(2.9rem, 6vw, 6.4rem)',
                maxWidth: '13ch',
              }}
            >
              {keyboard.name}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                mt: 3,
                maxWidth: '56ch',
                color: 'text.secondary',
                fontSize: { xs: '1rem', md: '1.07rem' },
              }}
            >
              {keyboard.summary}
            </Typography>
          </Box>

          <Box
            component="dl"
            sx={{
              m: 0,
              borderTop: '1px solid',
              borderColor: 'divider',
            }}
          >
            {specs.map((spec) => (
              <Box
                key={spec.label}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: '96px minmax(0, 1fr)',
                  gap: 2,
                  py: 1.45,
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Typography
                  component="dt"
                  sx={{
                    fontFamily: fonts.mono,
                    fontSize: '0.62rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'text.secondary',
                    pt: 0.2,
                  }}
                >
                  {spec.label}
                </Typography>
                <Typography
                  component="dd"
                  sx={{
                    m: 0,
                    fontSize: '0.93rem',
                    lineHeight: 1.5,
                    color: 'text.primary',
                  }}
                >
                  {spec.value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box
          component="section"
          aria-label="Photographs"
          sx={{ mt: { xs: 6, md: 9 } }}
        >
          <Box
            sx={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              border: '1px solid',
              borderColor: 'divider',
              backgroundColor: '#070a0c',
            }}
          >
            <Box
              component="button"
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Open photograph ${activeIndex + 1} of ${photos.length} in full screen`}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',
                p: 0,
                border: 0,
                backgroundColor: 'transparent',
                cursor: 'zoom-in',
                '&:focus-visible': {
                  outline: '2px solid',
                  outlineColor: 'primary.main',
                  outlineOffset: -4,
                },
              }}
            >
              <Picture
                imageKey={activePhoto.image}
                alt={activePhoto.alt}
                sizes="(min-width: 1200px) 82vw, 100vw"
                priority
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  width: '100%',
                }}
                imgSx={{
                  width: 'auto',
                  height: 'auto',
                  maxWidth: '100%',
                  maxHeight: { xs: 'none', md: '76vh' },
                  objectFit: 'contain',
                  backgroundColor: 'transparent',
                  backgroundImage: 'none',
                }}
              />
            </Box>

            <IconButton
              onClick={() => setLightboxOpen(true)}
              aria-label="View full screen"
              sx={{
                position: 'absolute',
                top: { xs: 12, md: 16 },
                right: { xs: 12, md: 16 },
                border: '1px solid rgba(255, 255, 255, 0.25)',
                backgroundColor: 'rgba(5, 8, 9, 0.64)',
                backdropFilter: 'blur(10px)',
                color: 'text.primary',
                '&:hover': {
                  backgroundColor: 'rgba(5, 8, 9, 0.9)',
                  borderColor: 'primary.main',
                },
              }}
            >
              <ZoomOutMapRounded sx={{ fontSize: 19 }} />
            </IconButton>

            {photos.length > 1 ? (
              <Box
                aria-hidden
                sx={{
                  position: 'absolute',
                  left: { xs: 12, md: 16 },
                  bottom: { xs: 12, md: 16 },
                  px: 1.2,
                  py: 0.6,
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  backgroundColor: 'rgba(5, 8, 9, 0.64)',
                  backdropFilter: 'blur(10px)',
                  fontFamily: fonts.mono,
                  fontSize: '0.62rem',
                  letterSpacing: '0.1em',
                  color: 'text.primary',
                }}
              >
                {pad(activeIndex + 1)} / {pad(photos.length)}
              </Box>
            ) : null}
          </Box>

          <Typography
            sx={{
              mt: 1.75,
              fontFamily: fonts.mono,
              fontSize: '0.63rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'primary.main',
            }}
          >
            {activePhoto.caption}
          </Typography>

          {photos.length > 1 ? (
            <Box
              role="group"
              aria-label="Choose a photograph"
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: 'repeat(3, minmax(0, 1fr))',
                  sm: 'repeat(5, minmax(0, 1fr))',
                },
                gap: { xs: 1.25, md: 1.5 },
                mt: 3,
              }}
            >
              {photos.map((photo: KeyboardPhoto, photoIndex: number) => {
                const selected = photoIndex === activeIndex

                return (
                  <Box
                    key={photo.image}
                    component="button"
                    type="button"
                    onClick={() => setActiveIndex(photoIndex)}
                    aria-label={`Show photograph ${photoIndex + 1}: ${photo.caption}`}
                    aria-pressed={selected}
                    sx={{
                      position: 'relative',
                      aspectRatio: '4 / 3',
                      p: 0,
                      overflow: 'hidden',
                      border: '1px solid',
                      borderColor: selected ? 'primary.main' : 'divider',
                      backgroundColor: 'background.paper',
                      cursor: 'pointer',
                      opacity: selected ? 1 : 0.58,
                      transition: 'opacity 160ms ease, border-color 160ms ease',
                      '&:hover': { opacity: 1 },
                      '&:focus-visible': {
                        outline: '2px solid',
                        outlineColor: 'primary.main',
                        outlineOffset: 3,
                      },
                    }}
                  >
                    <Picture
                      imageKey={photo.image}
                      alt=""
                      sizes="(min-width: 900px) 16vw, 30vw"
                      fill
                    />
                  </Box>
                )
              })}
            </Box>
          ) : null}
        </Box>

        <Box
          component="nav"
          aria-label="More boards"
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: '1fr 1fr' },
            mt: { xs: 7, md: 10 },
            borderTop: '1px solid',
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <AppLink
            to="/keyboards/$slug"
            params={{ slug: previous.slug }}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: 0.75,
              py: { xs: 2.75, md: 3.5 },
              pr: 3,
              borderBottom: { xs: '1px solid', sm: 'none' },
              borderRight: { sm: '1px solid' },
              borderColor: 'divider',
              color: 'inherit',
              transition: 'background-color 160ms ease',
              '&:hover': {
                backgroundColor: 'rgba(243, 239, 230, 0.025)',
              },
              '&:hover .nav-name': { color: 'primary.main' },
              '&:hover .prev-arrow': { transform: 'translateX(-4px)' },
              '&:focus-visible': {
                outline: '2px solid',
                outlineColor: 'primary.main',
                outlineOffset: 3,
              },
            }}
          >
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <ArrowBackRounded
                className="prev-arrow"
                sx={{
                  fontSize: 17,
                  color: 'text.secondary',
                  transition: 'transform 160ms ease',
                }}
              />
              <Typography
                component="span"
                sx={{
                  fontFamily: fonts.mono,
                  fontSize: '0.62rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'text.secondary',
                }}
              >
                Previous board
              </Typography>
            </Stack>
            <Typography
              component="span"
              className="nav-name"
              variant="h3"
              sx={{
                fontSize: 'clamp(1.45rem, 2.7vw, 2.3rem)',
                transition: 'color 160ms ease',
              }}
            >
              {previous.name}
            </Typography>
          </AppLink>

          <AppLink
            to="/keyboards/$slug"
            params={{ slug: next.slug }}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: { xs: 'flex-start', sm: 'flex-end' },
              textAlign: { xs: 'left', sm: 'right' },
              gap: 0.75,
              py: { xs: 2.75, md: 3.5 },
              pl: { sm: 3 },
              color: 'inherit',
              transition: 'background-color 160ms ease',
              '&:hover': {
                backgroundColor: 'rgba(243, 239, 230, 0.025)',
              },
              '&:hover .nav-name': { color: 'primary.main' },
              '&:hover .next-arrow': { transform: 'translateX(4px)' },
              '&:focus-visible': {
                outline: '2px solid',
                outlineColor: 'primary.main',
                outlineOffset: 3,
              },
            }}
          >
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Typography
                component="span"
                sx={{
                  fontFamily: fonts.mono,
                  fontSize: '0.62rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'text.secondary',
                }}
              >
                Next board
              </Typography>
              <ArrowForwardRounded
                className="next-arrow"
                sx={{
                  fontSize: 17,
                  color: 'text.secondary',
                  transition: 'transform 160ms ease',
                }}
              />
            </Stack>
            <Typography
              component="span"
              className="nav-name"
              variant="h3"
              sx={{
                fontSize: 'clamp(1.45rem, 2.7vw, 2.3rem)',
                transition: 'color 160ms ease',
              }}
            >
              {next.name}
            </Typography>
          </AppLink>
        </Box>
      </Container>

      <PhotoLightbox
        open={lightboxOpen}
        photos={photos}
        index={Math.min(activeIndex, photos.length - 1)}
        name={keyboard.name}
        onIndexChange={setActiveIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </Box>
  )
}
