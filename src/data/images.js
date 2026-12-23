// All photography is served from Unsplash's CDN (free to use under the Unsplash license).
export const img = (id, w = 1200, q = 75) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`

// Zoomed detail views of the same photo (focal-point crops), so a gallery never mixes in other cars.
const VIEWS = [null, [0.5, 0.6, 1.45], [0.33, 0.62, 1.9], [0.68, 0.6, 1.9]]
export const galleryOf = (id, w, h, q = 75) =>
  VIEWS.map((v) => (v ? `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=${q}&crop=focalpoint&fp-x=${v[0]}&fp-y=${v[1]}&fp-z=${v[2]}` : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=${q}`))

export const SCENES = {
  hero: '1568605117036-5fe5e7bab0b7',
  heroAlt: '1616788494707-ec28f08d05a1',
  sell: '1533106418989-88406c7cc8ca',
  auth: '1567808291548-fc3ee04dbcf0',
  about: '1617788138017-80ad40651399',
  aboutAlt: '1494905998402-395d579af36f',
  interior: '1610647752706-3bb12232b3ab',
  detail: '1514316454349-750a7fd3da3a',
  contact: '1503736334956-4c8f8e92946d',
}
