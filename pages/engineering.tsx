import BirdCameo from '@/components/BirdCameo';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import Head from 'next/head';
import Link from 'next/link';
import styles from '../styles/Page.module.css';

export default function Engineering() {
  return (
    <>
      <Head>
        <title>Engineering - Jeet Khamar</title>
        <meta name="description" content="Engineering insights and technical articles by Jeet Khamar" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      
      <div className="site-shell">
        <SiteHeader />

        <main className={styles.main}>
          <h1 className={styles.pageTitle}>Engineering</h1>
          <p className={styles.description}>
            The hard lessons learned from building software, scaling machine learning systems, and solving context engineering problems.
          </p>
          <BirdCameo scene="engineering" />
          <div className={styles.content}>
            <article className={styles.post}>
              <Link href="/engineering/staying-unstuck-at-a-startup" className={styles.thoughtLink}>
                <h2>Staying Unstuck at a Startup</h2>
                <p className={styles.date}>March 14, 2026 • 8 min read</p>
                <p>
                  At a startup, being stuck isn't a minor annoyance. It's an emergency. Here's how I've learned to never fully stop moving.
                </p>
              </Link>
            </article>
          </div>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
