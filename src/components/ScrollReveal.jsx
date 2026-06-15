import { useRef, useEffect, useState } from 'react';

/* ─────────────────────────────────────────────────────────────────────────────
   ScrollReveal
   A lightweight wrapper that fades + slides children into view on scroll.

   Props:
     children   — what to reveal
     delay      — transition-delay in ms (default 0)
     className  — extra class names for the wrapper div (default '')
     threshold  — IntersectionObserver threshold 0–1 (default 0.15)
     direction  — 'up' | 'down' | 'left' | 'right' (default 'up')
     distance   — translate distance in px (default 30)
───────────────────────────────────────────────────────────────────────────── */
export default function ScrollReveal({
  children,
  delay = 0,
  className = '',
  threshold = 0.15,
  direction = 'up',
  distance = 30,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  /* Compute initial transform based on direction */
  const initialTransform = (() => {
    switch (direction) {
      case 'down':  return `translateY(-${distance}px)`;
      case 'left':  return `translateX(${distance}px)`;
      case 'right': return `translateX(-${distance}px)`;
      case 'up':
      default:      return `translateY(${distance}px)`;
    }
  })();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    /* If IntersectionObserver isn't supported, just show immediately */
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          /* Once revealed, we don't need to keep observing */
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const style = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'translate(0, 0)' : initialTransform,
    transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
    willChange: 'opacity, transform',
  };

  return (
    <div ref={ref} style={style} className={className}>
      {children}
    </div>
  );
}
