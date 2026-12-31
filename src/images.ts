import manifest from './generated/images.json'

export type ImageKey = keyof typeof manifest

export interface ImageVariant {
  width: number
  url: string
}

export interface ImageAsset {
  width: number
  height: number
  aspectRatio: number
  lqip: string
  variants: {
    avif: ImageVariant[]
    webp: ImageVariant[]
    jpeg: ImageVariant[]
  }
}

const images = manifest as Record<ImageKey, ImageAsset>

export function getImage(key: ImageKey): ImageAsset {
  return images[key]
}

export function getJpegUrl(key: ImageKey, preferredWidth = 960): string {
  const variants = getImage(key).variants.jpeg
  const match = variants.find((variant) => variant.width >= preferredWidth)
  return (match ?? variants[variants.length - 1]).url
}

export function getSrcSet(
  key: ImageKey,
  format: keyof ImageAsset['variants'],
): string {
  return getImage(key)
    .variants[format].map((variant) => `${variant.url} ${variant.width}w`)
    .join(', ')
}
