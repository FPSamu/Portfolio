/** Índices impresos como en un periódico: 01, 02, 03… */
export function folio(index: number): string {
  return String(index + 1).padStart(2, '0');
}
