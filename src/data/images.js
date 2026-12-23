// All photography is served from Unsplash's CDN (free to use under the Unsplash license).
export const img = (id, w = 1200, q = 75) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`

// Zoomed detail views of the same photo (focal-point crops), so a gallery never mixes in other cars.
const VIEWS = [null, [0.5, 0.6, 1.45], [0.33, 0.62, 1.9], [0.68, 0.6, 1.9]]
