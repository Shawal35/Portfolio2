import { useEffect, useState } from 'react';

// Returns the id of the section currently crossing the upper part of the
// viewport. Elements are looked up on every pass because the sections are
// lazy-loaded and may not exist yet when this hook first runs.
export function useActiveSection(ids) {
  const [active, setActive] = useState('');

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.4;
      let current = '';

      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= marker) current = id;
      }

      // A short last section never reaches the marker, so pin it at page end.
      const lastId = ids[ids.length - 1];
      const atPageEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atPageEnd && window.scrollY > 0 && document.getElementById(lastId)) current = lastId;

      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ids]);

  return active;
}
