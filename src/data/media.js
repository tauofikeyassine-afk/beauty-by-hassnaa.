// Add a photo: put name.webp and name-s.webp (640px) in public/media/<folder>, then add a line below.
export const src = (id, small) => `/media/${id}${small ? '-s' : ''}.webp`
export const NAILS = [
  { id: 'nails/french-crystal-salon', cat: 'french', alt: 'altFrenchCrystal' },
  { id: 'nails/fuchsia-gold-salon', cat: 'art', alt: 'altFuchsia' },
  { id: 'nails/french-glitter', cat: 'french', alt: 'altFrenchGlitter' },
  { id: 'nails/french-burgundy', cat: 'french', alt: 'altBurgundy' },
  { id: 'nails/fuchsia-gold', cat: 'art', alt: 'altFuchsia' },
  { id: 'nails/french-classic', cat: 'french', alt: 'altFrench' },
  { id: 'nails/burgundy-bows', cat: 'art', alt: 'altBows' },
  { id: 'nails/almond-french', cat: 'french', alt: 'altAlmond' },
  { id: 'nails/almond-crystals', cat: 'art', alt: 'altCrystals' },
  { id: 'nails/mint-art', cat: 'art', alt: 'altMint' },
  { id: 'nails/pink-almond', cat: 'art', alt: 'altPink' },
  { id: 'services/pedicure-french', cat: 'care', alt: 'altFeet' },
]
export const HAIR = [{ id: 'hair/balayage-waves', cat: 'hair', alt: 'altWaves' }]
export const BEFORE_AFTER = [1, 2, 3].map((n) => ({ before: `hair/ba${n}-before`, after: `hair/ba${n}-after` }))
export const SALON = [
  { id: 'services/pedicure-spa', cat: 'care', alt: 'altSpa' },
  { id: 'services/manicure-spa', cat: 'care', alt: 'altSpa' },
  { id: 'services/facial', cat: 'care', alt: 'altFacial' },
  { id: 'services/hair-care', cat: 'hair', alt: 'altHairCare' },
]
const v = (name, cat, title) => ({ src: `/media/videos/${name}.mp4`, poster: `/media/videos/${name}-poster.webp`, cat, title })
export const VIDEOS = [
  v('salon-rituals', 'care', 'vRituals'),
  v('french-mani-pedi', 'nails', 'vFrench'),
  v('pink-almond', 'nails', 'vAlmond'),
  v('hair-smoothing-2', 'hair', 'vSmooth'),
  v('hair-smoothing-1', 'hair', 'vSmooth'),
  v('hair-smoothing-3', 'hair', 'vSmooth'),
]
