import { type RefObject, useEffect, useRef, useState } from 'react';
import BirdNote from './BirdNote';
import styles from '../styles/Weaverbird.module.css';

type Point = { x: number; y: number };
type Direction = -1 | 1;

const pose = { rest: 0, blink: 1, crouch: 2, wingsUp: 3, wingsDown: 4, brake: 5, reach: 6 };
const flightFrames = [pose.wingsUp, pose.brake, pose.wingsDown, pose.brake];
const nestCapacity = 3;

function arc(from: Point, to: Point, progress: number, height: number): Point {
  return {
    x: from.x + (to.x - from.x) * progress,
    y: from.y + (to.y - from.y) * progress - Math.sin(progress * Math.PI) * height,
  };
}

function flap(elapsed: number) {
  return flightFrames[Math.floor(elapsed / 60) % flightFrames.length];
}

export function GrassPatch({ patchRef, className }: {
  patchRef: RefObject<HTMLSpanElement>;
  className: string;
}) {
  return (
    <span ref={patchRef} className={`${styles.patch} ${className}`} aria-hidden="true">
      <span className={styles.ground} />
      <span className={styles.blades} />
      <span className={styles.landing} data-landing />
      <span className={`${styles.bladeShape} ${styles.sourceBlade}`} data-source-blade />
    </span>
  );
}

export default function Weaverbird({ foragePatch }: { foragePatch: RefObject<HTMLSpanElement> }) {
  const nearbyPatch = useRef<HTMLSpanElement>(null);
  const restingBird = useRef<HTMLSpanElement>(null);
  const traveller = useRef<HTMLSpanElement>(null);
  const blade = useRef<HTMLSpanElement>(null);
  const nest = useRef<HTMLSpanElement>(null);
  const raf = useRef<number>();
  const settle = useRef<Animation>();
  const running = useRef(false);
  const [active, setActive] = useState(false);
  const [trips, setTrips] = useState(0);

  useEffect(() => () => {
    if (raf.current !== undefined) cancelAnimationFrame(raf.current);
    settle.current?.cancel();
  }, []);

  const filled = Math.min(trips, nestCapacity);

  function gatherGrass() {
    const homeSprite = restingBird.current;
    const actor = traveller.current;
    const prop = blade.current;
    const basket = nest.current;
    if (running.current || !homeSprite || !actor || !prop || !basket) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) {
      setTrips((count) => count + 1);
      return;
    }

    const homeBox = homeSprite.getBoundingClientRect();
    const home = { x: homeBox.left + 48, y: homeBox.top + 90 };
    const distantBox = foragePatch.current?.getBoundingClientRect();
    const useDistantPatch = distantBox && distantBox.width > 0 && distantBox.top >= 100 &&
      distantBox.bottom <= window.innerHeight - 25 && Math.abs(distantBox.top - home.y) <= 380;
    const patch = useDistantPatch ? foragePatch.current : nearbyPatch.current;
    const marker = patch?.querySelector<HTMLElement>('[data-landing]')?.getBoundingClientRect();
    const source = patch?.querySelector<HTMLElement>('[data-source-blade]');
    if (!patch || !marker || !source) return;
    const sourceBox = source.getBoundingClientRect();
    const landing = { x: marker.left, y: marker.top };
    const plantedBlade = { x: sourceBox.left + sourceBox.width / 2, y: sourceBox.top + sourceBox.height / 2 };
    const outward: Direction = landing.x < home.x ? -1 : 1;
    const inward: Direction = outward === 1 ? -1 : 1;
    const grip: Direction = plantedBlade.x < landing.x ? -1 : 1;
    const plantedAngle = grip * 25;
    patch.removeAttribute('data-picked');
    patch.setAttribute('data-foraging', 'true');
    const distance = Math.abs(landing.x - home.x);
    const lift = Math.min(68, 24 + distance * .23);
    const travelTime = Math.max(440, Math.min(760, 360 + distance * 1.15));
    const start = performance.now();
    const landedAt = 185 + travelTime;
    const returningAt = landedAt + 1150;
    const homeAt = returningAt + travelTime;
    const tuckedAt = homeAt + 280;
    const lastBlade = trips === nestCapacity - 1;
    const end = tuckedAt + (lastBlade ? 805 : 420);
    let rockedNest = false;
    let picked = false;

    running.current = true;
    setActive(true);

    function stop(complete: boolean) {
      if (raf.current !== undefined) cancelAnimationFrame(raf.current);
      raf.current = undefined;
      running.current = false;
      patch!.removeAttribute('data-foraging');
      setActive(false);
      if (complete) setTrips((count) => count + 1);
      else patch!.removeAttribute('data-picked');
    }

    function frame(now: number) {
      // The flight uses viewport coordinates. Reset safely if the page moves mid-flight.
      const current = homeSprite!.getBoundingClientRect();
      if (Math.abs(current.left - homeBox.left) > 2 || Math.abs(current.top - homeBox.top) > 2 ||
          motion.matches) {
        stop(false);
        return;
      }

      const elapsed = now - start;
      let point = home;
      let direction = outward;
      let currentPose: number = pose.rest;
      let bladePoint = plantedBlade;
      let bladeAngle = plantedAngle;
      const bladeLifted = elapsed >= landedAt + 235;
      let showBlade = bladeLifted;
      if (bladeLifted && !picked) {
        picked = true;
        patch!.setAttribute('data-picked', 'true');
      }

      if (elapsed < 185) {
        currentPose = pose.crouch;
      } else if (elapsed < landedAt) {
        const time = elapsed - 185;
        const progress = time / travelTime;
        point = arc(home, landing, progress, lift);
        currentPose = progress > .84 ? pose.brake : flap(time);
      } else if (elapsed < returningAt) {
        const time = elapsed - landedAt;
        point = landing;
        if (time < 135) {
          currentPose = time < 60 ? pose.brake : pose.crouch;
        } else if (time < 235) {
          direction = grip;
        } else if (time < 790) {
          direction = grip;
          const reset = time >= 485 && time < 590;
          // The beak pulls one end while the other end stays rooted.
          const tension = time < 485 ? Math.min(1, (time - 235) / 170)
            : reset ? 0 : Math.min(1, (time - 590) / 145);
          const pull = tension * (time < 485 ? 4 : 9);
          currentPose = reset ? pose.crouch : pose.reach;
          point = { x: landing.x + grip * (4 - pull), y: landing.y + (reset ? 0 : 8) };
          bladePoint = { x: plantedBlade.x - grip * pull * .38, y: plantedBlade.y - pull * .35 };
          bladeAngle = plantedAngle - grip * pull * 2;
        } else if (time < 965) {
          direction = grip;
          // The blade comes loose. Carry the recoil through the bird's body.
          const recoil = Math.sin(Math.PI * Math.min(1, (time - 790) / 175));
          const rise = Math.min(1, (time - 790) / 150);
          currentPose = time < 880 ? pose.reach : pose.rest;
          point = { x: landing.x - grip * (6 + 12 * recoil), y: landing.y + 7 - 12 * recoil };
          bladePoint = { x: point.x + grip * 54, y: point.y - (13 + 32 * rise) };
          bladeAngle = grip * (12 - 28 * recoil);
        } else {
          direction = time < 1040 ? grip : inward;
          currentPose = time < 1080 ? pose.rest : pose.crouch;
          bladePoint = { x: landing.x + direction * 54, y: landing.y - (currentPose === pose.crouch ? 41 : 48) };
          bladeAngle = direction * 19;
        }
      } else if (elapsed < homeAt) {
        const time = elapsed - returningAt;
        const progress = time / travelTime;
        direction = inward;
        point = arc(landing, home, progress, lift + 8);
        currentPose = progress > .84 ? pose.brake : flap(time);
        bladePoint = { x: point.x + direction * 49, y: point.y - 46 };
        bladeAngle = direction * 20;
      } else if (elapsed < tuckedAt) {
        const time = elapsed - homeAt;
        direction = 1;
        currentPose = time < 85 ? pose.crouch : pose.reach;
        const tuck = Math.max(0, (time - 85) / 195);
        bladePoint = { x: home.x + 48 + tuck * 4, y: home.y - (time < 85 ? 41 : 20 - 25 * tuck) };
        bladeAngle = 34;
      } else {
        direction = 1;
        showBlade = false;
        const settling = elapsed - tuckedAt;
        currentPose = settling < 170 ? pose.blink : pose.rest;
        if (lastBlade) {
          const basketSeat = { x: home.x + 40, y: home.y + 9 };
          if (settling < 175) point = arc(home, basketSeat, settling / 175, 13);
          else if (settling < 630) {
            point = basketSeat;
            currentPose = pose.crouch;
          } else point = arc(basketSeat, home, Math.min(1, (settling - 630) / 175), 13);
        }
        if (!rockedNest) {
          rockedNest = true;
          settle.current?.cancel();
          settle.current = basket!.animate(
            [{ rotate: '0deg' }, { rotate: '13deg' }, { rotate: '-7deg' }, { rotate: '3deg' }, { rotate: '0deg' }],
            { duration: 420, easing: 'ease-out' },
          );
        }
      }

      actor!.style.transform = `translate(${Math.round(point.x) - 48}px, ${Math.round(point.y) - 90}px) scaleX(${direction})`;
      const frameId = String(currentPose);
      if (actor!.dataset.pose !== frameId) {
        actor!.dataset.pose = frameId;
        actor!.style.backgroundPositionX = `${-96 * currentPose}px`;
      }
      prop!.style.transform = `translate(${Math.round(bladePoint.x) - 11}px, ${Math.round(bladePoint.y) - 5}px) rotate(${bladeAngle}deg)`;
      prop!.style.opacity = showBlade ? '1' : '0';

      if (elapsed < end) raf.current = requestAnimationFrame(frame);
      else stop(true);
    }

    frame(start);
  }

  return (
    <figure className={styles.figure} data-active={active}>
      <span className={styles.habitat} aria-hidden="true">
        <span className={styles.scene}>
          <span className={styles.flurry}>
            <span /><span /><span /><span /><span />
          </span>
          <span className={styles.perch} />
          <GrassPatch patchRef={nearbyPatch} className={styles.nearbyPatch} />
          <span className={styles.nest} data-filled={filled} ref={nest}>
            <span />
          </span>
          <span className={styles.bird} ref={restingBird} />
        </span>
      </span>
      <figcaption className={styles.caption}>
        <button type="button" className={styles.action} aria-disabled={active} onClick={gatherGrass}>
          Put him to work
        </button>
        <BirdNote className={styles.action} />
      </figcaption>
      <span className="visually-hidden" role="status">
        {trips > 0 && (trips <= nestCapacity
          ? `The weaverbird added a blade of grass. ${filled} of ${nestCapacity} in the nest.`
          : 'The weaverbird returned to its finished nest.')}
      </span>
      <span className={styles.stage} aria-hidden="true">
        <span className={styles.traveller} ref={traveller} />
        <span className={`${styles.bladeShape} ${styles.blade}`} ref={blade} />
      </span>
    </figure>
  );
}
