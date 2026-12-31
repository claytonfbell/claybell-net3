import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { createFileRoute } from '@tanstack/react-router'
import { CollectionCard } from '#/components/CollectionCard'
import { keyboards, photographCount } from '#/data/keyboards'

export const Route = createFileRoute('/keyboards/')({
  head: () => ({
    meta: [
      { title: 'The Collection — Claybell Keyboards' },
      {
        name: 'description',
        content:
          'Every custom mechanical keyboard in the archive, photographed at the workbench.',
      },
      {
        property: 'og:title',
        content: 'The Collection — Claybell Keyboards',
      },
      {
        property: 'og:description',
        content:
          'Every custom mechanical keyboard in the archive, photographed at the workbench.',
      },
      {
        property: 'og:image',
        content: 'https://claybell.net/images/keyboards/1976-960.jpg',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
  component: CollectionPage,
})

function CollectionPage() {
  return (
    <Box component="main" id="main-content">
      <Container maxWidth="xl" sx={{ pt: { xs: 5, md: 7 } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              md: 'minmax(0, 1.3fr) minmax(0, 0.7fr)',
            },
            gap: { xs: 2, md: 8 },
            alignItems: 'end',
          }}
        >
          <Typography
            component="h1"
            variant="h1"
            sx={{ fontSize: 'clamp(3.5rem, 8vw, 8rem)' }}
          >
            The collection
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              pb: { md: 1.25 },
            }}
          >
            {keyboards.length} boards. {photographCount} photographs.
          </Typography>
        </Box>

        <Box
          sx={{
            mt: { xs: 4, md: 5.5 },
            columnCount: { xs: 1, sm: 2, lg: 3 },
            columnGap: { xs: 0, sm: 3, lg: 4 },
          }}
        >
          {keyboards.map((keyboard) => (
            <CollectionCard key={keyboard.slug} keyboard={keyboard} />
          ))}
        </Box>
      </Container>
    </Box>
  )
}
