// JSON para incrustar en <script>: sin «<», ningún texto (p. ej. el título de un cuestionario)
// puede cerrar la etiqueta ni abrir otra. El resultado sigue siendo JSON equivalente.
export function toScriptJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}
