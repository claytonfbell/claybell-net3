import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded'
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded'
import CloseRounded from '@mui/icons-material/CloseRounded'
import Box from '@mui/material/Box'
import Dialog from '@mui/material/Dialog'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useEffect } from 'react'
import { Picture } from '#/components/Picture'
import type { KeyboardPhoto } from '#/data/keyboards'
import { fonts } from '#/theme'

interface PhotoLightboxProps {
  open: boolean
  photos: KeyboardPhoto[]
  index: number
  name: string
  onIndexChange: (index: number) => void
  onClose: () => void
}

const pad = (value: number) => String(value).padStart(2, '0')

const navButtonSx = {
  position: 'absolute',
  top: '50%',
  zIndex: 2,
  width: { xs: 40, sm: 48 },
  height: { xs: 40, sm: 48 },
  transform: 'translateY(-50%)',
  border: '1px solid rgba(255, 255, 255, 0.26)',
  backgroundColor: 'rgba(5, 8, 9, 0.62)',
  backdropFilter: 'blur(8px)',
  color: 'text.primary',
  transition: 'background-color 160ms ease, border-color 160ms ease',
  '&:hover': {
    backgroundColor: 'rgba(5, 8, 9, 0.92)',
    borderColor: 'primary.main',
  },
} as const

export function PhotoLightbox({
  open,
  photos,
  index,
  name,
  onIndexChange,
  onClose,
}: PhotoLightboxProps) {
  const photo = photos[index]

  useEffect(() => {
    if (!open || photos.length < 2) {
      return
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onIndexChange((index + 1) % photos.length)
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onIndexChange((index - 1 + photos.length) % photos.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [index, onIndexChange, open, photos.length])

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen
      aria-label={`${name} — full-screen photo viewer`}
      slotProps={{
        paper: {
          sx: {
            backgroundColor: '#050708',
            backgroundImage: 'none',
          },
        },
      }}
    >
      <Box
        sx={{
          height: '100dvh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Stack
          direction="row"
          spacing={2}
          sx={{
            alignItems: 'center',
            justifyContent: 'space-between',
            px: { xs: 2, sm: 3, md: 4 },
            py: 1.5,
            borderBottom: '1px solid',
            borderColor: 'divider',
            flexShrink: 0,
          }}
        >
          <Stack
            direction="row"
            spacing={1.5}
            sx={{ minWidth: 0, alignItems: 'center' }}
          >
            <Typography
              sx={{
                fontFamily: fonts.mono,
                fontSize: '0.68rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'text.primary',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {name}
            </Typography>
            <Typography
              sx={{
                flexShrink: 0,
                fontFamily: fonts.mono,
                fontSize: '0.65rem',
                letterSpacing: '0.08em',
                color: 'text.secondary',
              }}
            >
              {pad(index + 1)} / {pad(photos.length)}
            </Typography>
          </Stack>

          <IconButton
            onClick={onClose}
            aria-label="Close photo viewer"
            sx={{ color: 'text.primary', flexShrink: 0 }}
          >
            <CloseRounded />
          </IconButton>
        </Stack>

        <Box
          sx={{
            position: 'relative',
            flex: 1,
            minHeight: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            px: { xs: 1, sm: 7, md: 10 },
            py: { xs: 1.5, sm: 3 },
          }}
        >
          {photos.length > 1 ? (
            <IconButton
              onClick={() =>
                onIndexChange((index - 1 + photos.length) % photos.length)
              }
              aria-label="Previous photo"
              sx={{ ...navButtonSx, left: { xs: 6, sm: 18 } }}
            >
              <ArrowBackRounded />
            </IconButton>
          ) : null}

          <Picture
            imageKey={photo.image}
            alt={photo.alt}
            sizes="92vw"
            priority
            sx={{
              maxWidth: '100%',
              maxHeight: '100%',
              display: 'flex',
              justifyContent: 'center',
            }}
            imgSx={{
              width: 'auto',
              height: 'auto',
              maxWidth: '100%',
              maxHeight: { xs: '62dvh', sm: '70dvh', md: '72dvh' },
              objectFit: 'contain',
              backgroundColor: 'transparent',
              backgroundImage: 'none',
            }}
          />

          {photos.length > 1 ? (
            <IconButton
              onClick={() => onIndexChange((index + 1) % photos.length)}
              aria-label="Next photo"
              sx={{ ...navButtonSx, right: { xs: 6, sm: 18 } }}
            >
              <ArrowForwardRounded />
            </IconButton>
          ) : null}
        </Box>

        <Box
          sx={{
            px: { xs: 2, sm: 3 },
            py: { xs: 1.75, sm: 2 },
            borderTop: '1px solid',
            borderColor: 'divider',
            textAlign: 'center',
            flexShrink: 0,
          }}
        >
          <Typography
            sx={{
              fontFamily: fonts.mono,
              fontSize: '0.62rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'primary.main',
            }}
          >
            {photo.caption}
          </Typography>
        </Box>
      </Box>
    </Dialog>
  )
}
