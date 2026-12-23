import React, { useEffect, useRef } from 'react';

export default function ScrollReveal({ children, className = "", delayClass = "", style }) {
  const domRef = useRef();

  useEffect(() => {
    const currentRef = domRef.current;
    if (!currentRef) return;

    // Immediately reveal elements already inside or above the viewport
    const rect = currentRef.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      currentRef.classList.add('visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01 }
    );

    observer.observe(currentRef);

    return () => {
      observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div ref={domRef} className={`reveal ${delayClass} ${className}`} style={style}>
      {children}
    </div>
  );
}
