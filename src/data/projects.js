/**
 * Proyectos reales (fotos tomadas en obras de Imperial Remodeling EVR).
 * Los textos describen SOLO lo que se ve en cada foto: no se inventan clientes, ciudades ni fechas.
 * Para agregar o cambiar un proyecto: copia la foto a public/images/ y agrega un bloque aqui.
 */
export const PROJECTS = [
  {
    img: '/images/proj-kitchen.jpg',
    tag: { es: 'Cocina', en: 'Kitchen' },
    title: { es: 'Encimera de cuarzo blanco', en: 'White quartz countertops' },
    desc: { es: 'Gabinetes oscuros, isla y encimera de cuarzo blanco.', en: 'Dark cabinets, island and white quartz countertops.' },
    alt: { es: 'Cocina con gabinetes oscuros y encimera de cuarzo blanco', en: 'Kitchen with dark cabinets and white quartz countertops' },
  },
  {
    img: '/images/proj-bath-wood.jpg',
    tag: { es: 'Baño', en: 'Bathroom' },
    title: { es: 'Pared de madera y vanidad blanca', en: 'Wood-slat wall and white vanity' },
    desc: { es: 'Pared de listones de madera, lámparas doradas y dos lavabos.', en: 'Wood-slat wall, brass sconces and two vessel sinks.' },
    alt: { es: 'Baño con pared de listones de madera y vanidad blanca', en: 'Bathroom with a wood-slat wall and white vanity' },
  },
  {
    img: '/images/proj-bath-glass.jpg',
    tag: { es: 'Baño', en: 'Bathroom' },
    title: { es: 'Ducha de vidrio y azulejo gris', en: 'Glass shower and gray tile' },
    desc: { es: 'Ducha con puerta de vidrio, azulejo gris y espejo grande.', en: 'Glass-door shower, gray tile and a large mirror.' },
    alt: { es: 'Baño con ducha de vidrio y azulejo gris', en: 'Bathroom with a glass shower and gray tile' },
  },
  {
    img: '/images/proj-exterior.jpg',
    tag: { es: 'Exterior', en: 'Exterior' },
    title: { es: 'Pintura exterior de casa', en: 'House exterior painting' },
    desc: { es: 'Pintura exterior completa en una casa de dos pisos.', en: 'Full exterior paint on a two-story house.' },
    alt: { es: 'Casa de dos pisos con pintura exterior nueva', en: 'Two-story house with fresh exterior paint' },
  },
  {
    img: '/images/proj-commercial.jpg',
    tag: { es: 'Comercial', en: 'Commercial' },
    title: { es: 'Restaurante: piso y acabados', en: 'Restaurant: flooring and finishes' },
    desc: { es: 'Interior comercial con piso tipo madera y pared de listones.', en: 'Commercial interior with wood-look flooring and a slat wall.' },
    alt: { es: 'Comedor de restaurante con piso tipo madera', en: 'Restaurant dining room with wood-look flooring' },
  },
  {
    img: '/images/proj-stairs.jpg',
    tag: { es: 'Pisos', en: 'Flooring' },
    title: { es: 'Escalera con piso nuevo', en: 'Staircase with new flooring' },
    desc: { es: 'Escalera con piso tipo madera y zoclo blanco.', en: 'Staircase with wood-look flooring and white baseboards.' },
    alt: { es: 'Escalera con piso tipo madera nuevo', en: 'Staircase with new wood-look flooring' },
  },
  {
    img: '/images/casa-sala.webp',
    tag: { es: 'Remodelación', en: 'Remodel' },
    title: { es: 'Sala amplia con molduras', en: 'Open living room with wall molding' },
    desc: { es: 'Sala con piso de madera, molduras blancas y ventanas al frente.', en: 'Living room with wood-look flooring, white molding and front windows.' },
    alt: { es: 'Sala amplia con piso de madera y molduras blancas', en: 'Open living room with wood-look flooring and white molding' },
  },
  {
    img: '/images/casa-entrada.webp',
    tag: { es: 'Remodelación', en: 'Remodel' },
    title: { es: 'Entrada con pared de listones', en: 'Entry with slat accent wall' },
    desc: { es: 'Pared de listones de madera color nogal junto a la puerta de entrada.', en: 'Walnut-tone wood-slat wall beside the entry door.' },
    alt: { es: 'Entrada con pared de listones de madera color nogal', en: 'Entry with walnut-tone wood-slat wall' },
  },
  {
    img: '/images/casa-chimenea.webp',
    tag: { es: 'Remodelación', en: 'Remodel' },
    title: { es: 'Chimenea de pared y puertas al patio', en: 'Wall fireplace and patio doors' },
    desc: { es: 'Chimenea empotrada en pared gris y puertas de cristal hacia el patio.', en: 'Recessed fireplace in a gray wall with glass doors to the patio.' },
    alt: { es: 'Sala con chimenea de pared gris y puertas de cristal', en: 'Living room with gray wall fireplace and glass doors' },
  },
  {
    img: '/images/casa-cocina.webp',
    tag: { es: 'Cocina', en: 'Kitchen' },
    title: { es: 'Cocina blanca con ventanas', en: 'White kitchen with windows' },
    desc: { es: 'Gabinetes blancos, encimera clara y fregadero de acero.', en: 'White cabinets, light countertops and a stainless steel sink.' },
    alt: { es: 'Cocina con gabinetes blancos y fregadero de acero', en: 'White kitchen with stainless steel sink' },
  },
  {
    img: '/images/casa-patio.webp',
    tag: { es: 'Remodelación', en: 'Remodel' },
    title: { es: 'Vista al patio desde la sala', en: 'View to the patio from the living room' },
    desc: { es: 'Puertas de cristal con marco blanco que dan al patio cubierto.', en: 'White-framed glass doors opening to the covered patio.' },
    alt: { es: 'Puertas de cristal con marco blanco que dan al patio', en: 'White-framed glass doors opening to the patio' },
  },
]

/**
 * Resenas de clientes REALES. Esta lista esta vacia a proposito: se agregan aqui
 * (con el permiso del cliente) y aparecen solas debajo de los proyectos.
 *   { quote: { es: '...', en: '...' }, name: 'Nombre del cliente', place: 'Ciudad · Servicio' }
 */
export const REAL_REVIEWS = []
