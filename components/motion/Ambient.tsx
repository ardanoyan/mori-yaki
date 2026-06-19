import EmberCanvas from "./EmberCanvas";
import CursorTrail from "./CursorTrail";

/**
 * Fixed background atmosphere: breathing ember glow, film grain, vertical
 * kanji mark, rising embers, and the cursor trail. All pointer-events:none
 * and behind content. Canvas layers self-disable under reduced motion.
 */
export default function Ambient() {
  return (
    <>
      <div className="glow" aria-hidden="true" />
      <EmberCanvas />
      <CursorTrail />
      <div className="grain" aria-hidden="true" />
      <div className="kanji-mark" aria-hidden="true">
        森 焼 　 火 と 海
      </div>
    </>
  );
}
