import { useEffect, useRef } from 'react';

const activePopups = [];
let previousOverflow;

// Mount inside AnimatePresence so scroll stays locked through the exit animation.
export default function PopupLifecycle({ onClose }) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const token = {};
    if (activePopups.length === 0) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    activePopups.push(token);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && activePopups.at(-1) === token) {
        closeRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      activePopups.splice(activePopups.indexOf(token), 1);
      if (activePopups.length === 0) document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return null;
}
