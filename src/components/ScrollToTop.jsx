import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Flash the transition overlay
    setVisible(true);
    const t1 = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 150);
    const t2 = setTimeout(() => setVisible(false), 500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [pathname]);

  return (
    <div
      className="fixed inset-0 z-[9997] pointer-events-none transition-opacity duration-300"
      style={{
        background: 'linear-gradient(135deg, #00020d 0%, #0d1b3d 100%)',
        opacity: visible ? 0.35 : 0,
      }}
    />
  );
}
