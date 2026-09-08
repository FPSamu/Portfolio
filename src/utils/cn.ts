/** Une clases ignorando falsy. Suficiente sin traer una dependencia. */
export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ');
}
