import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import { useRouter } from 'next/router';

export default function SiteHeader() {
  const { pathname } = useRouter();

  return (
    <header className="site-header">
      <Link href="/" className="site-mark" aria-current={pathname === '/' ? 'page' : undefined}>Jeet Khamar</Link>
      <div className="site-header-actions">
        <nav aria-label="Main navigation">
          <Link href="/thoughts" aria-current={pathname === '/thoughts' ? 'page' : pathname.startsWith('/thoughts/') ? 'location' : undefined}>Thoughts</Link>
          <Link href="/engineering" aria-current={pathname === '/engineering' ? 'page' : pathname.startsWith('/engineering/') ? 'location' : undefined}>Engineering</Link>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
