import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { AppLink } from '#/components/AppLink'
import { Picture } from '#/components/Picture'
import type { Keyboard } from '#/data/keyboards'

export function CollectionCard({ keyboard }: { keyboard: Keyboard }) {
  const meta = [keyboard.layout, keyboard.material].filter(Boolean).join(' · ')

  return (
    <Box
      component="article"
      sx={{ breakInside: 'avoid', mb: { xs: 4.5, md: 5 } }}
    >
      <AppLink
        to="/keyboards/$slug"
        params={{ slug: keyboard.slug }}
        sx={{
          display: 'block',
          borderRadius: 0.5,
          '&:hover .collection-card-image img': {
            transform: 'scale(1.03)',
          },
          '&:hover .collection-card-title': {
            color: 'primary.main',
          },
          '&:focus-visible': {
            outline: '2px solid',
            outlineColor: 'primary.main',
            outlineOffset: 6,
          },
        }}
      >
        <Box
          className="collection-card-image"
          sx={{
            overflow: 'hidden',
            border: '1px solid',
            borderColor: 'divider',
            backgroundColor: 'background.paper',
            '& img': {
              transition: 'transform 650ms cubic-bezier(0.2, 0.7, 0.2, 1)',
            },
          }}
        >
          <Picture
            imageKey={keyboard.photos[0].image}
            alt={keyboard.photos[0].alt}
            sizes="(min-width: 1200px) 31vw, (min-width: 600px) 46vw, 100vw"
          />
        </Box>

        <Box sx={{ pt: 1.75 }}>
          <Typography
            variant="overline"
            sx={{
              display: 'block',
              mb: 0.6,
              color: 'text.secondary',
              fontSize: '0.62rem',
              letterSpacing: '0.1em',
            }}
          >
            {meta || 'Custom build'}
          </Typography>
          <Typography
            component="h2"
            variant="h3"
            className="collection-card-title"
            sx={{
              fontSize: 'clamp(1.35rem, 2.1vw, 1.75rem)',
              transition: 'color 160ms ease',
            }}
          >
            {keyboard.name}
          </Typography>
        </Box>
      </AppLink>
    </Box>
  )
}
