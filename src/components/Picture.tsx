import Box from '@mui/material/Box'
import type { SxProps, Theme } from '@mui/material/styles'
import { getImage, getSrcSet } from '#/images'
import type { ImageKey } from '#/images'

interface PictureProps {
  imageKey: ImageKey
  alt: string
  sizes?: string
  priority?: boolean
  fill?: boolean
  sx?: SxProps<Theme>
  imgSx?: SxProps<Theme>
}

function combineSx(
  base: SxProps<Theme>,
  extra?: SxProps<Theme>,
): SxProps<Theme> {
  if (!extra) {
    return base
  }

  return [base, ...(Array.isArray(extra) ? extra : [extra])]
}

export function Picture({
  imageKey,
  alt,
  sizes = '100vw',
  priority = false,
  fill = false,
  sx,
  imgSx,
}: PictureProps) {
  const asset = getImage(imageKey)
  const jpeg = asset.variants.jpeg
  const fallback = jpeg[Math.min(1, jpeg.length - 1)] ?? jpeg[0]

  const wrapperSx: SxProps<Theme> = fill
    ? { position: 'absolute', inset: 0, display: 'block', overflow: 'hidden' }
    : { display: 'block' }

  const baseImgSx: SxProps<Theme> = {
    display: 'block',
    width: '100%',
    height: fill ? '100%' : 'auto',
    objectFit: fill ? 'cover' : undefined,
    backgroundColor: 'background.paper',
    backgroundImage: `url("${asset.lqip}")`,
    backgroundPosition: 'center',
    backgroundSize: 'cover',
  }

  return (
    <Box component="picture" sx={combineSx(wrapperSx, sx)}>
      <Box
        component="source"
        type="image/avif"
        srcSet={getSrcSet(imageKey, 'avif')}
        sizes={sizes}
      />
      <Box
        component="source"
        type="image/webp"
        srcSet={getSrcSet(imageKey, 'webp')}
        sizes={sizes}
      />
      <Box
        component="img"
        src={fallback.url}
        srcSet={getSrcSet(imageKey, 'jpeg')}
        sizes={sizes}
        alt={alt}
        width={asset.width}
        height={asset.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        draggable={false}
        sx={combineSx(baseImgSx, imgSx)}
      />
    </Box>
  )
}
