/** Infinite marquee strip. CSS keyframe track, pauses on hover, off under
 *  reduced motion (handled in globals.css). Decorative, aria-hidden. */
export default function Marquee() {
  const content = (
    <span>
      <b>Robata</b> <span className="jp">炭火</span> · Suşi{" "}
      <span className="jp">寿司</span> · Binchotan közü · Sashimi ·{" "}
      <b>Ateş ve Deniz</b> <span className="jp">火と海</span> · Ocakbaşı ·{" "}
    </span>
  );
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {content}
        {content}
      </div>
    </div>
  );
}
