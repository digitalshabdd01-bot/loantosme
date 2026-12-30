const MAX_FILE_BYTES = 5 * 1024 * 1024
const MAX_ENCODED_LENGTH = 65536
const SIZE = 256

export async function prepareProfilePicture(file) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    throw new Error('Please select a JPG, PNG or WebP image.')
  }
  if (!file.size || file.size > MAX_FILE_BYTES) {
    throw new Error('Please select a photo smaller than or equal to 5 MB.')
  }

  let image
  try {
    image = await createImageBitmap(file)
  } catch {
    throw new Error('This image could not be opened. Please select another photo.')
  }

  try {
    const crop = Math.min(image.width, image.height)
    if (!crop) throw new Error('Please select a valid image.')
    const canvas = document.createElement('canvas')
    canvas.width = SIZE
    canvas.height = SIZE
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Photo processing is unavailable in this browser.')
    context.fillStyle = '#fff'
    context.fillRect(0, 0, SIZE, SIZE)
    context.drawImage(image, (image.width - crop) / 2, (image.height - crop) / 2, crop, crop, 0, 0, SIZE, SIZE)

    const prefix = 'data:image/jpeg;base64,'
    for (const quality of [0.85, 0.7, 0.55, 0.4, 0.25]) {
      const result = canvas.toDataURL('image/jpeg', quality)
      if (result.startsWith(prefix) && result.length <= prefix.length + MAX_ENCODED_LENGTH) return result
    }
    throw new Error('Photo could not be compressed. Try a different image.')
  } finally {
    image.close()
  }
}
