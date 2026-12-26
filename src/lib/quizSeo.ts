// Palabra clave de cada cuestionario ("RAID", "DNS"...) y los textos que se posicionan con ella.

// Numeración de temario: "Tema 1:", "Unidad Didáctica 1:", "UD1:", "RA1:", "SGY - UT1:"...
const UNIT_PREFIX = /^(?:[\p{L}\d]{2,6}\s*[-–—]\s*)?(?:tema|unidad(?:\s+did[aá]ctica)?|ud|ut|ra)\s*\d+(?:[.-]\d+)*\s*[:.\-–—]\s*/iu
// "Cuestionario de X", "Test sobre X", "Prueba de conocimientos sobre X".
const QUIZ_PREFIX = /^(?:cuestionario|test|prueba(?:\s+de\s+conocimientos)?|examen)\s+(?:tipo\s+test\s+)?(?:de|sobre)\s+/iu
const PART_SUFFIX = /\s*\(\s*\d+\s*[.ªº]*\s*parte\s*\)\s*$/iu

const MAX_TITLE_LENGTH = 60

/** Quita del título lo que nadie busca y deja el tema. Si no queda nada, devuelve el original. */
export function quizKeyword(title: string): string {
  const original = title.trim()
  const keyword = original.replace(UNIT_PREFIX, '').replace(QUIZ_PREFIX, '').replace(PART_SUFFIX, '').trim()
  return keyword || original
}

/** Encabezado y texto de los enlaces: "Test de RAID". */
export function quizHeading(title: string): string {
  return `Test de ${quizKeyword(title)}`
}

/** Título para buscadores: "Test de RAID con soluciones · Fundamentos de hardware". */
export function quizPageTitle(title: string, courseName = ''): string {
  const [main, ...rest] = quizKeyword(title).split(/:\s+/)
  const base = `Test de ${main} con soluciones${rest.length > 0 ? `: ${rest.join(': ')}` : ''}`
  const withCourse = courseName ? `${base} · ${courseName}` : base
  // La asignatura solo se añade si cabe en el resultado de búsqueda sin recortar el tema.
  return withCourse.length <= MAX_TITLE_LENGTH ? withCourse : base
}
