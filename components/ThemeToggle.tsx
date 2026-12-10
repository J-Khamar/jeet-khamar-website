import { useEffect, useState } from 'react';
import { darkThemeQuery, themeStorageKey } from '@/lib/theme';

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia(darkThemeQuery);

    function syncTheme() {
      const choice = document.documentElement.dataset.theme;
      setDark(choice === 'dark' || (choice !== 'light' && preference.matches));
    }

    function syncStoredTheme(event: StorageEvent) {
      if (event.key !== themeStorageKey && event.key !== null) return;
      if (event.newValue === 'light' || event.newValue === 'dark') {
        document.documentElement.dataset.theme = event.newValue;
      } else {
        delete document.documentElement.dataset.theme;
      }
      syncTheme();
    }

    syncTheme();
    preference.addEventListener('change', syncTheme);
    window.addEventListener('storage', syncStoredTheme);
    return () => {
      preference.removeEventListener('change', syncTheme);
      window.removeEventListener('storage', syncStoredTheme);
    };
  }, []);

  function toggle() {
    const next = dark ? 'light' : 'dark';

    document.documentElement.dataset.theme = next;
    setDark(next === 'dark');
    try {
      window.localStorage.setItem(themeStorageKey, next);
    } catch {
      // The current tab can still switch themes when storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Dark mode"
      aria-pressed={dark}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggle}
    >
      <span aria-hidden="true" className={dark ? 'theme-icon theme-icon-sun' : 'theme-icon theme-icon-moon'} />
    </button>
  );
}
