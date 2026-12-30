import { useLayoutEffect, useRef } from "react";

// Black is at the bottom. Each square is 45 units wide.
export const xy = (square) => [(7 - "abcdefgh".indexOf(square[0])) * 45, (square[1] - 1) * 45];

export function Arrow({ from, to, color }) {
  const [x1, y1] = xy(from).map((n) => n + 22.5);
  const [x2, y2] = xy(to).map((n) => n + 22.5);
  const length = Math.round(Math.hypot(x2 - x1, y2 - y1) * 100) / 100;
  const turn = Math.round((Math.atan2(y2 - y1, x2 - x1) * 18000) / Math.PI) / 100;
  return (
    <path
      transform={`translate(${x1} ${y1}) rotate(${turn})`}
      fill={color}
      opacity=".88"
      d={`M10-4H${length - 18}V-12L${length} 0 ${length - 18} 12V4H10z`}
    />
  );
}

function readPosition(position) {
  return position.split("/").flatMap((row, r) =>
    [...row.replace(/\d/g, (n) => ".".repeat(n))].map((piece, f) => ({
      name: "abcdefgh"[f] + (8 - r),
      dark: (r + f) % 2 === 1,
      piece: piece === "." ? null : (piece === piece.toLowerCase() ? "b" : "w") + piece.toLowerCase(),
    })),
  );
}

// slide moves the piece that just arrived on `to` from its old square.
export function Board({ position, from, to, slide = false, label, children }) {
  const arrived = useRef(null);
  const squares = readPosition(position);

  useLayoutEffect(() => {
    if (!slide || !arrived.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [x1, y1] = xy(from);
    const [x2, y2] = xy(to);
    const move = arrived.current.animate(
      [{ transform: `translate(${x1 - x2}px, ${y1 - y2}px)` }, { transform: "none" }],
      { duration: 200, easing: "ease-out" },
    );
    return () => move.cancel();
  }, [position, slide, from, to]);

  return (
    <svg viewBox="0 0 360 360" role="img" aria-label={label}>
      {squares.map(({ name, dark }) => {
        const [x, y] = xy(name);
        const fill = name === from || name === to ? "#f4d56f" : dark ? "#7795cb" : "#e9eef8";
        return <rect key={name} x={x} y={y} width="45" height="45" fill={fill} />;
      })}
      {squares.filter((s) => s.piece).map(({ name, piece }) => {
        const [x, y] = xy(name);
        return (
          <g key={name} ref={name === to ? arrived : null}>
            <use href={`#${piece}`} x={x} y={y} />
          </g>
        );
      })}
      {children}
    </svg>
  );
}
