import { useEffect, useRef, useState } from 'react';

// Fait apparaître son contenu en douceur quand on arrive dessus en défilant
export default function Reveler({ children }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observateur = new IntersectionObserver(([entree]) => {
      if (entree.isIntersecting) {
        setVisible(true);
        observateur.disconnect();
      }
    }, { threshold: 0.15 });
    observateur.observe(ref.current);
    return () => observateur.disconnect();
  }, []);

  return <div ref={ref} className={visible ? 'reveler visible' : 'reveler'}>{children}</div>;
}
