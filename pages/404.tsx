import Head from 'next/head';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import styles from '@/styles/Page.module.css';

export default function NotFound() {
  return (
    <div className="site-shell">
      <Head><title>Page not found · Jeet Khamar</title></Head>
      <SiteHeader />
      <main className={styles.main}>
        <p className={styles.archiveTitle}>404</p>
        <h1 className={styles.pageTitle}>Nothing to see here.</h1>
        <p className={styles.description}>The page may have moved. The homepage is still where I left it.</p>
        <Link href="/" className={styles.returnLink}>← Back to home</Link>
      </main>
      <SiteFooter />
    </div>
  );
}
