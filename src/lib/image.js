// Downscale an uploaded image to a JPEG data URL so it fits in localStorage.
export function compressImage(file, maxSize = 1280, quality = 0.72) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) return reject(new Error(`${file.name} is not an image`))
    if (file.size > 15 * 1024 * 1024) return reject(new Error(`${file.name} is larger than 15 MB`))
    const url = URL.createObjectURL(file)
    const im = new Image()
    im.onload = () => {
      const scale = Math.min(1, maxSize / Math.max(im.width, im.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(im.width * scale)
      canvas.height = Math.round(im.height * scale)
      canvas.getContext('2d').drawImage(im, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL('image/jpeg', quality))
    }
    im.onerror = () => { URL.revokeObjectURL(url); reject(new Error(`Could not read ${file.name}`)) }
    im.src = url
  })
}
