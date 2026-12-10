import { useEffect, useId, useRef, useState } from 'react';
import styles from '../styles/BirdNote.module.css';

export default function BirdNote({ className }: { className: string }) {
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(false);
  const wrapper = useRef<HTMLSpanElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLSpanElement>(null);
  const panelId = useId();
  const visible = open || preview;

  useEffect(() => {
    if (!visible) return;
    function dismiss(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) {
        setOpen(false);
        setPreview(false);
      }
    }
    function dismissWithKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      if (wrapper.current?.contains(document.activeElement)) trigger.current?.focus();
      setOpen(false);
      setPreview(false);
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', dismissWithKey);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', dismissWithKey);
    };
  }, [visible]);

  useEffect(() => {
    if (open && window.matchMedia('(pointer: coarse)').matches) {
      panel.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [open]);

  return (
    <span
      ref={wrapper}
      className={styles.note}
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setPreview(true); }}
      onPointerLeave={() => setPreview(false)}
      onBlur={(event) => {
        if (event.currentTarget.contains(event.relatedTarget)) return;
        setPreview(false);
        setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        className={className}
        aria-expanded={visible}
        aria-controls={panelId}
        onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) setPreview(true); }}
        onClick={() => {
          setPreview(false);
          setOpen(!open);
        }}
      >
        Why this bird?
      </button>
      <span ref={panel} id={panelId} className={styles.panel} hidden={!visible}>
        <span className={styles.card}>
          This is a Speke’s weaver, common around Nairobi, where I’m from. The males weave hanging nests out of grass, sometimes several in a season. One found his way onto my site and got straight to work. He’s still building.
        </span>
      </span>
    </span>
  );
}
