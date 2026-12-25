// price: number in MAD, or null = "price on request" (never invent a price)
export const PROMO_PRICE = 49
export const SERVICES = [
  { id: 'facial', price: PROMO_PRICE, img: 'services/facial' },
  { id: 'nails', price: PROMO_PRICE, img: 'nails/french-crystal-salon' },
  { id: 'feet', price: PROMO_PRICE, img: 'services/pedicure-french' },
  { id: 'lashes', price: PROMO_PRICE, img: null }, // add public/media/services/lashes.webp (+ lashes-s.webp), then set img: 'services/lashes'
  { id: 'pedicure', price: PROMO_PRICE, img: 'services/pedicure-spa' },
  { id: 'manicure', price: PROMO_PRICE, img: 'services/manicure-spa' },
  { id: 'wax', price: PROMO_PRICE, img: 'services/epilation' },
]
export const HAIR_SERVICES = [
  { id: 'styling', price: null, img: 'hair/balayage-waves' },
  { id: 'coloring', price: null, img: 'services/coloring' },
  { id: 'brushing', price: null, img: 'services/brushing' },
  { id: 'care', price: null, img: 'services/hair-care' },
]
export const ALL_SERVICES = [...SERVICES, ...HAIR_SERVICES]
