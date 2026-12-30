// A few twinkling gold specks beside a heading. The first two are for every screen,
// and the rest sit further out, so they only show on wide ones.
// Each speck: pixels from the middle, pixels from the top, size
const SPOTS = {
  hero: [[-160, 104, 10], [164, 108, 13], [-430, 232, 16], [440, 262, 14], [-388, 296, 7]],
  section: [[-136, 56, 9], [140, 50, 12], [-394, 140, 13], [400, 162, 11]],
};

export default function Sprinkles({ spots = "section" }) {
  return (
    <span className="sprinkles" aria-hidden="true">
      {SPOTS[spots].map(([x, y, size], i) => (
        <i key={i} className={size > 9 ? "star" : ""} style={{ left: `calc(50% + ${x}px)`, top: y, width: size, height: size, animationDelay: `${-((i * 0.83) % 3.4).toFixed(2)}s` }} />
      ))}
    </span>
  );
}
