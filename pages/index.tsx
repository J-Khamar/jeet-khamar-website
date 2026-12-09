import Head from 'next/head';
import { useRef } from 'react';
import Link from 'next/link';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import Weaverbird, { GrassPatch } from '@/components/Weaverbird';
import styles from '../styles/Home.module.css';

const writing = [
  {
    category: 'Thoughts',
    title: 'Writing Code Is the Easiest Thing an Agent Can Do',
    date: 'May 2026',
    dateTime: '2026-05-04',
    href: '/thoughts/writing-code-is-the-easiest-thing',
  },
  {
    category: 'Engineering',
    title: 'Staying Unstuck at a Startup',
    date: 'Mar 2026',
    dateTime: '2026-03-14',
    href: '/engineering/staying-unstuck-at-a-startup',
  },
];

export default function Home() {
  const grassPatch = useRef<HTMLSpanElement>(null);

  return (
    <>
      <Head>
        <title>Jeet Khamar</title>
        <meta name="description" content="Jeet Khamar - Building Rocket to automate software engineering" />
      </Head>
      <div className={`site-shell ${styles.homeShell}`}>
        <SiteHeader />
        <main className={styles.home}>
          <div>
            <section className={styles.hero} aria-labelledby="name">
              <h1 id="name" className={styles.name}>Jeet Khamar</h1>
              <p className={styles.intro}>
                I'm building <a href="https://www.rocket.new/" target="_blank" rel="noopener noreferrer">Rocket</a> to automate <a href="https://en.wikipedia.org/wiki/Vibe_coding" target="_blank" rel="noopener noreferrer">software engineering</a>. I spend most of my time designing constrained in-flow agents and solving context engineering problems.
              </p>
            </section>
            <section className={styles.writing} aria-labelledby="writing">
              <h2 id="writing">Recent writing</h2>
              <ul>
                {writing.map(({ category, title, date, dateTime, href }) => (
                  <li key={href}>
                    <Link className={styles.entry} href={href}>
                      <span>
                        <span className={styles.entryTitle}>{title}</span>
                        <span className={styles.meta}>{category} · <time dateTime={dateTime}>{date}</time></span>
                      </span>
                      <span className={styles.arrow} aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <GrassPatch patchRef={grassPatch} className={styles.foragePatch} />
            </section>
          </div>
          <section className={styles.about} aria-labelledby="about">
            <div>
              <h2 id="about">About</h2>
              <p className={styles.bio}>
                Originally from Nairobi, Kenya, I moved to India for my undergraduate studies in Computer Science and Math, where I developed a deep interest in machine learning algorithms and statistical methods.
              </p>
              <p className={styles.bio}>
                In the <a href="https://www.dhiwise.com/" target="_blank" rel="noopener noreferrer">past</a>, I have built production-grade machine learning pipelines, worked on similarity search problems, and fine-tuned large language models for domain-specific applications.
              </p>
            </div>
            <Weaverbird foragePatch={grassPatch} />
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
