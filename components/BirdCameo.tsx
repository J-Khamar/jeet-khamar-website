import { useEffect, useRef, useState } from 'react';
import styles from '../styles/BirdCameo.module.css';

type Cameo = 'thoughts' | 'engineering' | 'article';

export default function BirdCameo({ scene }: { scene: Cameo }) {
  const [awake, setAwake] = useState(false);
  const [seen, setSeen] = useState(false);
  const wakeTimer = useRef<number>();
  const peek = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (scene !== 'article' || !peek.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    observer.observe(peek.current);
    return () => observer.disconnect();
  }, [scene]);

  useEffect(() => () => window.clearTimeout(wakeTimer.current), []);

  if (scene === 'article') {
    return (
      <span ref={peek} className={styles.peek} data-seen={seen} aria-hidden="true">
        <span className={styles.sprite} />
      </span>
    );
  }

  if (scene === 'thoughts') {
    return (
      <span className={`${styles.cameo} ${styles.nap}`} data-awake={awake}>
        <button
          type="button"
          className={styles.wakeButton}
          aria-label="Wake the weaverbird"
          onClick={() => {
            window.clearTimeout(wakeTimer.current);
            setAwake(true);
            wakeTimer.current = window.setTimeout(() => setAwake(false), 850);
          }}
        >
          <span className={styles.actor} aria-hidden="true">
            <span className={styles.sprite} />
            <span className={`${styles.sprite} ${styles.awakeEye}`} />
          </span>
          <span className={styles.snore} aria-hidden="true"><span>z</span><span>Z</span><span>Z</span></span>
          <span className={styles.startle} aria-hidden="true" />
          <span className={`${styles.startle} ${styles.tapStartle}`} aria-hidden="true" />
        </button>
      </span>
    );
  }

  return (
    <span className={`${styles.cameo} ${styles.workbench}`} aria-hidden="true">
      <span className={styles.bench} />
      <span className={styles.monitor}>
        <span className={styles.screen}>
          <span className={styles.cursor} />
        </span>
      </span>
      <span className={styles.keyboard}><span /></span>
      <span className={styles.actor}>
        <span className={styles.sprite} />
      </span>
    </span>
  );
}
