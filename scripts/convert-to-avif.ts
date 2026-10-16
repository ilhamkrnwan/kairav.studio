import sharp from 'sharp'
import { readdir, stat } from 'node:fs/promises'
import { join, extname, basename } from 'node:path'

export async function convertFileToAvif(
  inputPath: string,
  outputPath?: string,
  quality: number = 82
) {
  const targetOut = outputPath || inputPath.replace(/\.(png|jpe?g|webp)$/i, '.avif')
  console.log(`Converting ${inputPath} -> ${targetOut}...`)
  
  await sharp(inputPath)
    .avif({
      quality,
      effort: 6,
      chromaSubsampling: '4:4:4'
    })
    .toFile(targetOut)

  const originalStat = await stat(inputPath)
  const avifStat = await stat(targetOut)
  const reduction = (((originalStat.size - avifStat.size) / originalStat.size) * 100).toFixed(1)
  console.log(
    `✓ Converted: ${basename(inputPath)} (${(originalStat.size / 1024).toFixed(1)} KB) -> ${basename(targetOut)} (${(avifStat.size / 1024).toFixed(1)} KB) [-${reduction}%]`
  )
  return targetOut
}

export async function convertDirectory(dirPath: string, quality: number = 82) {
  const entries = await readdir(dirPath, { withFileTypes: true })
  for (const entry of entries) {
    const fullPath = join(dirPath, entry.name)
    if (entry.isDirectory()) {
      await convertDirectory(fullPath, quality)
    } else {
      const ext = extname(entry.name).toLowerCase()
      if (['.png', '.jpg', '.jpeg'].includes(ext)) {
        await convertFileToAvif(fullPath, undefined, quality)
      }
    }
  }
}

// If run directly
if ((import.meta as any).main) {
  const arg1 = process.argv[2]
  const arg2 = process.argv[3]
  const quality = process.argv[4] ? parseInt(process.argv[4], 10) : 85

  if (!arg1) {
    console.log('Starting AVIF batch conversion in: public')
    await convertDirectory('public', 85)
  } else {
    const s = await stat(arg1)
    if (s.isDirectory()) {
      console.log(`Starting AVIF batch conversion in directory: ${arg1}`)
      await convertDirectory(arg1, quality)
    } else {
      console.log(`Converting single file: ${arg1} -> ${arg2 || 'auto'}`)
      await convertFileToAvif(arg1, arg2, quality)
    }
  }
  console.log('AVIF conversion complete!')
}
