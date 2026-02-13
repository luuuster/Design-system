import type { ButtonHTMLAttributes, ReactNode } from 'react';

/** Variantes visuais do botão */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link' | 'destructive';

/** Tamanhos disponíveis */
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Variante visual do botão.
   * - `primary` — ação principal, fundo rosa (primary-50)
   * - `secondary` — ação secundária, fundo escuro (secondary-50)
   * - `outline` — borda neutra, fundo transparente
   * - `ghost` — sem borda, fundo transparente, hover sutil
   * - `link` — aparência de link, sem fundo nem borda
   * - `destructive` — ação destrutiva, fundo vermelho
   * @default 'primary'
   */
  variant?: ButtonVariant;

  /** Tamanho do botão.
   * - `sm` — 14px, padding compacto
   * - `md` — 16px, padding padrão
   * - `lg` — 18px, padding amplo
   * - `icon` — quadrado, apenas ícone (requer `aria-label`)
   * @default 'md'
   */
  size?: ButtonSize;

  /** Exibe spinner e desabilita interação.
   * @default false
   */
  loading?: boolean;

  /** Elemento ícone renderizado à esquerda do texto */
  iconLeft?: ReactNode;

  /** Elemento ícone renderizado à direita do texto */
  iconRight?: ReactNode;

  /** Faz o botão ocupar 100% da largura do container.
   * @default false
   */
  fullWidth?: boolean;
}
