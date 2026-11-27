// Texto basico (ingles) que se inyecta en <noscript> de cada pagina durante el build,
// para que buscadores y asistentes de IA que no ejecutan JavaScript lean los hechos del negocio.
// Solo hechos que ya aparecen en el sitio. No agregar datos sin confirmar con el dueno.
const CONTACT =
  'Call or text 214-517-1951. Email velez@imperialremodelingevr.com. Monday to Saturday, 8:00 AM to 6:00 PM. English and Spanish.'
const AREA = 'Dallas, Plano, Frisco, Allen, Richardson, McKinney, Garland and Irving, Texas.'
const SERVICES = [
  'Kitchen remodeling',
  'Bathroom remodeling',
  'Epoxy floors',
  'Professional painting',
  'Electrical',
  'Plumbing',
]

export const STATIC = {
  '/': {
    h1: 'Kitchen & Bathroom Remodeling in Dallas–Fort Worth',
    body: [
      'Imperial Remodeling EVR is a bilingual (English/Spanish) remodeling and general contracting company in Dallas–Fort Worth with more than 10 years of experience. We work on homes and commercial spaces and offer free estimates.',
      'Service area: ' + AREA,
      CONTACT,
    ],
    list: SERVICES,
  },
  '/services': {
    h1: 'Remodeling Services in Dallas–Fort Worth',
    body: ['Services offered by Imperial Remodeling EVR across Dallas and the Metroplex. Request a free estimate.', CONTACT],
    list: SERVICES,
  },
  '/about': {
    h1: 'About Imperial Remodeling EVR',
    body: [
      'A family-led, bilingual remodeling company serving Dallas and the Metroplex with more than 10 years of experience.',
      CONTACT,
    ],
  },
  '/gallery': {
    h1: 'Remodeling Project Gallery',
    body: ['Kitchen, bathroom and whole-home remodeling projects by Imperial Remodeling EVR in Dallas–Fort Worth.', CONTACT],
  },
  '/reviews': {
    h1: 'Real Remodeling Projects',
    body: ['Real photos from Imperial Remodeling EVR job sites: kitchens, bathrooms, exteriors, flooring and commercial spaces.', CONTACT],
  },
  '/contact': {
    h1: 'Free Remodeling Estimate',
    body: ['Request a free remodeling estimate in Dallas–Fort Worth. Service area: ' + AREA, CONTACT],
  },
}
