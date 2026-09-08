import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useInView } from '@/hooks';
import { cn } from '@/utils/cn';

interface RevealProps {
  children: ReactNode;
  /** Retardo en ms; sirve para escalonar listas. */
  delay?: number;
  as?: ElementType;
  className?: string;
  /** Sin `plain`, aplica la traslación por defecto de `.reveal`. */
  plain?: boolean;
}

/**
 * Envoltorio que añade `is-revealed` al entrar en pantalla.
 * Los hijos deciden qué hacer con esa clase (ver global.css).
 */
export function Reveal({
  children,
  delay = 0,
  as: Tag = 'div',
  className,
  plain = false,
}: RevealProps) {
  const { ref, revealClass } = useInView<HTMLDivElement>();

  return (
    <Tag
      ref={ref}
      className={cn(!plain && 'reveal', revealClass, className)}
      style={delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
