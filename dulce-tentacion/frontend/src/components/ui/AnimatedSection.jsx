/**
 * AnimatedSection — envuelve contenido con scroll-reveal animation
 */

import { useScrollAnimation } from "../../hooks/useScrollAnimation";

export default function AnimatedSection({ children, delay = 0, className = "", style = {} }) {
  const [ref, visible] = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(18px)",
        transition: `opacity 0.65s ease ${delay}s, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
