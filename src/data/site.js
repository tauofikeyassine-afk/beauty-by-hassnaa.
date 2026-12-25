export const SITE = {
  phoneDisplay: '+212 725 312 140',
  whatsapp: 'https://wa.me/212725312140',
  instagram: 'https://www.instagram.com/beautybyhassna/',
  lat: 34.259472,
  lng: -6.587139,
}
export const MAP_EMBED = `https://www.google.com/maps?q=${SITE.lat},${SITE.lng}&z=17&output=embed`
export const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${SITE.lat},${SITE.lng}`
export const waLink = (text) => (text ? `${SITE.whatsapp}?text=${encodeURIComponent(text)}` : SITE.whatsapp)
