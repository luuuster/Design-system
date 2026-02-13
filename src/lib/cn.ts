/**
 * Utilitário para combinar classes CSS condicionalmente.
 * Filtra valores falsy e junta as classes restantes.
 *
 * @example
 * cn('base', isActive && 'active', size === 'lg' && 'text-lg')
 * // => "base active text-lg"
 */
export function cn(...inputs: (string | boolean | undefined | null)[]): string {
  return inputs.filter(Boolean).join(' ');
}
