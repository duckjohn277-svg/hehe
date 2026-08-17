import { useRef, type ReactNode, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Magnetic wrapper — children gently follow the cursor.
 * GPU transforms only. Disabled feel on coarse pointers via smaller radius.
 */
export default function Magnetic({
  children,
  strength = 0.4,
  className = '',
  as = 'div',
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
  as?: 'div' | 'button' | 'a';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 250, damping: 18, mass: 0.5 });

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const mx = e.clientX - (rect.left + rect.width / 2);
    const my = e.clientY - (rect.top + rect.height / 2);
    x.set(mx * strength);
    y.set(my * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Comp = motion[as];

  return (
    <Comp
      ref={ref as never}
      className={className}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </Comp>
  );
}
