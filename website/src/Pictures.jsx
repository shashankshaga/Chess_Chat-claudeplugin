// The pictures in the three feature cards.

// The sample game after 28. Ra6, where Black can win. Black is at the bottom.
const POSITION = "2k2b2/1b6/R3p1pp/4p3/2P1P2P/3r4/1P3PP1/4KB1R";
const xy = (square) => [(7 - "abcdefgh".indexOf(square[0])) * 45, (square[1] - 1) * 45];

// White's winning chance after each move of the sample game
const GRAPH = "0,100 0,50 1,47 2,41 3,44 4,44 5,63 6,55 7,73 8,74 9,77 10,61 11,65 12,63 13,63 14,60 15,60 16,56 17,56 18,54 19,56 20,54 21,56 22,45 23,46 24,45 25,45 26,17 27,38 28,28 29,28 30,28 31,34 32,20 33,20 34,19 35,16 36,6 37,6 38,6 39,6 40,6 41,6 42,5 43,5 44,5 45,5 46,5 47,5 48,5 49,6 50,6 51,11 52,10 53,10 54,3 55,85 56,15 57,23 58,9 59,34 60,16 61,32 62,38 63,39 64,15 65,15 66,5 67,6 68,6 69,6 70,4 71,4 72,2 73,2 74,2 75,2 75,100";

function Arrow({ from, to, color, number }) {
  const [x1, y1] = xy(from).map((n) => n + 22.5);
  const [x2, y2] = xy(to).map((n) => n + 22.5);
  const length = Math.round(Math.hypot(x2 - x1, y2 - y1) * 100) / 100;
  const turn = Math.round((Math.atan2(y2 - y1, x2 - x1) * 18000) / Math.PI) / 100;
  const part = Math.min(0.5, 28 / length);
  const x = Math.round(x1 + (x2 - x1) * part), y = Math.round(y1 + (y2 - y1) * part);
  return (
    <>
      <path transform={`translate(${x1} ${y1}) rotate(${turn})`} fill={color} opacity=".9" d={`M10-4H${length - 18}V-12L${length} 0 ${length - 18} 12V4H10z`} />
      {number && <circle cx={x} cy={y} r="10" fill="#10131b" stroke={color} strokeWidth="2.7" />}
      {number && <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">{number}</text>}
    </>
  );
}

function Board({ label, children }) {
  const squares = POSITION.split("/").flatMap((row, r) =>
    [...row.replace(/\d/g, (n) => ".".repeat(n))].map((piece, f) => ({ piece, name: "abcdefgh"[f] + (8 - r), dark: (r + f) % 2 })));
  return (
    <svg className="pic-board" viewBox="0 0 360 360" role="img" aria-label={label}>
      <rect width="360" height="360" fill="#e9eef8" />
      {squares.filter((s) => s.dark).map(({ name }) => <rect key={name} x={xy(name)[0]} y={xy(name)[1]} width="45" height="45" fill="#7795cb" />)}
      {squares.filter((s) => s.piece !== ".").map(({ name, piece }) => (
        <use key={name} href={`#${piece === piece.toLowerCase() ? "b" : "w"}${piece.toLowerCase()}`} x={xy(name)[0]} y={xy(name)[1]} />
      ))}
      {children}
    </svg>
  );
}

const ICONS = {
  chat: "M4 6.500A2.500 2.500 0 0 1 6.500 4h11A2.500 2.500 0 0 1 20 6.500v7a2.500 2.500 0 0 1-2.500 2.500H11l-5 4v-4.100a2.500 2.500 0 0 1-2-2.400z",
  server: "M4 5h16v6H4zM4 13h16v6H4zM7.500 8h.01M7.500 16h.01",
  app: "M4 5h16v14H4zM4 9h16M12 9v10M4 14h16",
};
export function Icon({ name }) {
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[name]} /></svg>;
}

// Card 1: the engine's best move, and the whole game as a graph
export function BestPicture() {
  return (
    <div className="shot">
      <Board label="A chess board with Stockfish's best move, bishop to b4, shown as a green arrow">
        <Arrow from="f8" to="b4" color="#1f8a4c" />
      </Board>
      <div className="shot-row"><span>Best move <b>Bb4+</b></span><span>-4.8</span></div>
      <svg className="shot-graph" viewBox="0 0 75 100" preserveAspectRatio="none" aria-hidden="true"><polygon points={GRAPH} fill="#dfe6f4" /></svg>
    </div>
  );
}

// Card 2: a rook picked up, with dots on the squares it can move to
const ROOK_MOVES = ["d1", "d2", "d4", "d5", "d6", "d7", "d8", "a3", "b3", "c3", "e3", "f3", "g3", "h3"];
export function TryPicture() {
  const [x, y] = xy("d3");
  return (
    <div className="shot">
      <Board label="A chess board with a rook picked up and dots on the squares it can move to">
        <rect x={x + 2} y={y + 2} width="41" height="41" fill="none" stroke="#1c38ea" strokeWidth="4" />
        {ROOK_MOVES.map((square) => <circle key={square} cx={xy(square)[0] + 22.5} cy={xy(square)[1] + 22.5} r="7" fill="#1c38ea" opacity=".65" />)}
      </Board>
      <div className="shot-row"><span>Your idea <b>Pick a square</b></span></div>
      <div className="shot-ask" aria-hidden="true">Ask Claude</div>
    </div>
  );
}

// Card 3: a plan drawn on the board
export function PlanPicture() {
  return (
    <div className="shot">
      <Board label="A chess board with a plan drawn as two numbered arrows">
        <Arrow from="f8" to="b4" color="#1c56ea" number="1" />
        <Arrow from="b7" to="a6" color="#1c56ea" number="2" />
      </Board>
      <div className="shot-row"><span>Your plan <b>2 moves</b></span></div>
      <div className="shot-ask" aria-hidden="true">Ask Claude</div>
    </div>
  );
}
