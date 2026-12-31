import { mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import sharp from 'sharp'

const root = fileURLToPath(new URL('..', import.meta.url))
const keyboardSource = path.join(root, 'assets/keyboards')
const outputRoot = path.join(root, 'public/images')
const manifestPath = path.join(root, 'src/generated/images.json')
const keyboardWidths = [480, 960, 1440, 2000]
const imageExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp'])

const formats = {
  avif: {
    extension: 'avif',
    encode: (pipeline) => pipeline.avif({ quality: 52, effort: 3 }),
  },
  webp: {
    extension: 'webp',
    encode: (pipeline) => pipeline.webp({ quality: 78, effort: 4 }),
  },
  jpeg: {
    extension: 'jpg',
    encode: (pipeline) => pipeline.jpeg({ quality: 82, mozjpeg: true }),
  },
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function getWidths(sourceWidth, preferred, maximum) {
  const candidates = preferred.filter((width) => width < sourceWidth)
  const last = Math.min(sourceWidth, maximum)
  return [...new Set([...candidates, last])].sort((a, b) => a - b)
}

async function addImage({
  source,
  key,
  slug,
  urlBase,
  outputDir,
  preferredWidths,
  maximumWidth,
}) {
  const metadata = await sharp(source).metadata()

  if (!metadata.width || !metadata.height) {
    throw new Error(`Could not read the dimensions of ${source}`)
  }

  const rotated =
    metadata.orientation !== undefined && metadata.orientation >= 5
  const width = rotated ? metadata.height : metadata.width
  const height = rotated ? metadata.width : metadata.height
  const widths = getWidths(width, preferredWidths, maximumWidth)
  const variants = { avif: [], webp: [], jpeg: [] }

  for (const variantWidth of widths) {
    await Promise.all(
      Object.entries(formats).map(async ([formatName, format]) => {
        const filename = `${slug}-${variantWidth}.${format.extension}`
        const destination = path.join(outputDir, filename)

        await format
          .encode(
            sharp(source)
              .rotate()
              .resize({ width: variantWidth, withoutEnlargement: true }),
          )
          .toFile(destination)

        variants[formatName].push({
          width: variantWidth,
          url: `${urlBase}/${filename}`,
        })
      }),
    )
  }

  const lqipBuffer = await sharp(source)
    .rotate()
    .resize({ width: 24, withoutEnlargement: true })
    .webp({ quality: 35 })
    .toBuffer()

  return {
    key,
    image: {
      width,
      height,
      aspectRatio: Number((width / height).toFixed(4)),
      lqip: `data:image/webp;base64,${lqipBuffer.toString('base64')}`,
      variants,
    },
  }
}

const startedAt = Date.now()
const manifest = {}

await rm(outputRoot, { recursive: true, force: true })
await mkdir(path.join(outputRoot, 'keyboards'), { recursive: true })
await mkdir(path.dirname(manifestPath), { recursive: true })

const keyboardFiles = (await readdir(keyboardSource))
  .filter((file) => imageExtensions.has(path.extname(file).toLowerCase()))
  .filter((file) => !file.startsWith('.'))
  .sort((a, b) => a.localeCompare(b))

for (const file of keyboardFiles) {
  const key = file.slice(0, -path.extname(file).length)
  const slug = slugify(key)
  const result = await addImage({
    source: path.join(keyboardSource, file),
    key,
    slug,
    urlBase: '/images/keyboards',
    outputDir: path.join(outputRoot, 'keyboards'),
    preferredWidths: keyboardWidths,
    maximumWidth: 2000,
  })

  manifest[result.key] = result.image
}

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)

const seconds = ((Date.now() - startedAt) / 1000).toFixed(1)
console.log(
  `images: ${keyboardFiles.length} keyboards generated in ${seconds}s`,
)
