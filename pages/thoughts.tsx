import BirdCameo from '@/components/BirdCameo';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import Head from 'next/head';
import Link from 'next/link';
import styles from '../styles/Page.module.css';

export default function Thoughts() {
  return (
    <>
      <Head>
        <title>Thoughts - Jeet Khamar</title>
        <meta name="description" content="Thoughts and writings by Jeet Khamar" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      
      <div className="site-shell">
        <SiteHeader />

        <main className={styles.main}>
          <h1 className={styles.pageTitle}>Thoughts</h1>
          <p className={styles.description}>
            A series of personal notes where I share my thoughts, feelings, and perspective — not just about the work I do, but how I see the world and myself.
          </p>
          <div className={styles.content}>
            {/* Featured Recent Posts */}
            <section>
              <h2 className={styles.archiveTitle}>Featured</h2>
              <article className={styles.post}>
                <Link href="/thoughts/writing-code-is-the-easiest-thing" className={styles.thoughtLink}>
                  <h3>Writing Code Is the Easiest Thing an Agent Can Do</h3>
                  <p className={styles.date}>May 4, 2026 • 8 min read</p>
                  <p>
                    Code is where agents feel at home. The real frontier isn&apos;t software engineers - it&apos;s the domain experts who always had the knowledge but never had the abstraction layer.
                  </p>
                </Link>
              </article>
            </section>
            
            {/* Archive - Compact List for Older Posts */}
            <section>
              <div className={styles.archiveHeading}>
                <h2 className={styles.archiveTitle}>Archive</h2>
                <BirdCameo scene="thoughts" />
              </div>
              <div className={styles.compactList}>
                <Link href="/thoughts/two-years-of-learning" className={styles.compactLink}>
                  <div className={styles.compactPost}>
                    <span className={styles.compactTitle}>Two Years of Learning in Two Minutes</span>
                    <span className={styles.compactDate}>Mar 8, 2026 • 6 min</span>
                  </div>
                </Link>
                <Link href="/thoughts/what-comes-after-code" className={styles.compactLink}>
                  <div className={styles.compactPost}>
                    <span className={styles.compactTitle}>What Comes After Code</span>
                    <span className={styles.compactDate}>Sep 27, 2025 • 4 min</span>
                  </div>
                </Link>
              </div>
            </section>
          </div>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
