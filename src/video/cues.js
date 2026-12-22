/**
 * Un tramo del recorrido por pagina (misma regla que la musica en src/audio/cues.js):
 * cada pagina muestra SOLO su tramo, continuo y sin cortes. Ninguna muestra el video entero.
 * Los segundos son de public/videos/hero-evr.mp4 (39.7 s), que queda como original.
 * Cada tramo es su propio archivo: para cambiarlo, edita los segundos en
 * scripts/cut-tour.sh y ejecuta ese script.
 */
export const VIDEO_CUE = {
  '/': 'tour-home', //         sala y chimenea -> pared de madera
  '/services': 'tour-services', // cocina
  '/about': 'tour-about', //      Ernesto de frente
  '/gallery': 'tour-gallery', //  chimenea y ventanales
  '/reviews': 'tour-projects', // ventanas -> entrada
  '/contact': 'tour-contact', //  saludo con el sombrero
}
