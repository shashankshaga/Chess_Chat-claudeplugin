import { useRef, useState } from "react";
import { Arrow, Board, xy } from "./Board.jsx";
import { REPO } from "./links.js";
import { PUZZLES } from "./puzzles.js";

const NAMES = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };

// All 64 squares in the order they appear on screen, with Black at the bottom
const SQUARES = [..."12345678"].flatMap((rank) => [..."hgfedcba"].map((file) => file + rank));

// "e4" -> "white pawn", or undefined for an empty square
function pieceNames(position) {
  const names = {};
  position.split("/").forEach((row, r) => {
    let file = 0;
    for (const letter of row) {
      if (/\d/.test(letter)) file += Number(letter);
      else {
        const color = letter === letter.toLowerCase() ? "black" : "white";
        names["abcdefgh"[file++] + (8 - r)] = `${color} ${NAMES[letter.toLowerCase()]}`;
      }
    }
  });
  return names;
}

// Uses the same limits as the real review: 10 points lost is a mistake, 20 is a blunder.
function judge(puzzle, move) {
  const lost = move.chance - puzzle.moves[puzzle.best].chance; // chance is White's, and you're Black
  if (move === puzzle.moves[puzzle.best]) return ["best", "Best move"];
  if (lost >= 20) return ["blunder", "Blunder"];
  if (lost >= 10) return ["mistake", "Mistake"];
  return ["best", "Good move"];
}

export default function Try() {
  const [number, setNumber] = useState(0);
  const [picked, setPicked] = useState(null); // the square of the piece you clicked
  const [played, setPlayed] = useState(null); // the move you made, such as "f8b4"
  const [focus, setFocus] = useState("e8"); // the one square the Tab key stops on
  const grid = useRef(null);

  const puzzle = PUZZLES[number];
  const move = puzzle.moves[played];
  const [tag, verdict] = move ? judge(puzzle, move) : [];
  const position = move ? move.position : puzzle.position;
  const names = pieceNames(position);
  const targets = picked ? Object.keys(puzzle.moves).filter((m) => m.startsWith(picked)).map((m) => m.slice(2, 4)) : [];

  function open(next) {
    setNumber(next);
    setPicked(null);
    setPlayed(null);
  }

  function click(square) {
    setFocus(square);
    if (played) return;
    if (targets.includes(square)) {
      setPlayed(picked + square);
      setPicked(null);
    } else {
      setPicked(square !== picked && names[square]?.startsWith("black") ? square : null);
    }
  }

  function onKeyDown(event) {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[event.key];
    if (!step) return;
    event.preventDefault();
    const from = SQUARES.indexOf(focus);
    const to = from + step;
    if (to < 0 || to > 63 || (Math.abs(step) === 1 && to >> 3 !== from >> 3)) return;
    setFocus(SQUARES[to]);
    grid.current.children[to].focus();
  }

  return (
    <section id="try" className="wrap">
      <h2>Try it: find the move that was missed</h2>
      <p className="sub">Positions from the same real game. Play any legal move for Black and see how Stockfish scores it.</p>

      <div className="try">
        <div className="try-board">
          <Board
            position={position}
            from={played?.slice(0, 2)}
            to={played?.slice(2, 4)}
            slide={Boolean(move)}
            label={`Chess board, ${move ? `after ${move.san}` : "Black to move"}`}
          >
            {picked && <rect x={xy(picked)[0] + 2} y={xy(picked)[1] + 2} width="41" height="41" fill="none" stroke="#1c38ea" strokeWidth="4" />}
            {targets.map((square) => {
              const [x, y] = xy(square);
              return names[square]
                ? <circle key={square} cx={x + 22.5} cy={y + 22.5} r="19" fill="none" stroke="#1c38ea" strokeWidth="4" opacity=".7" />
                : <circle key={square} cx={x + 22.5} cy={y + 22.5} r="7" fill="#1c38ea" opacity=".6" />;
            })}
            {move?.reply && <Arrow from={move.reply.slice(0, 2)} to={move.reply.slice(2, 4)} color="#c0322b" />}
          </Board>
          <div className="squares" ref={grid} role="group" aria-label="Squares. Use the arrow keys to move around and Enter to choose." onKeyDown={onKeyDown}>
            {SQUARES.map((square) => (
              <button
                key={square}
                type="button"
                tabIndex={square === focus ? 0 : -1}
                aria-label={`${square}, ${names[square] ?? "empty"}${targets.includes(square) ? ", can move here" : ""}`}
                aria-pressed={square === picked}
                onClick={() => click(square)}
              />
            ))}
          </div>
        </div>

        <div className="try-side">
          <div className="picks" role="group" aria-label="Choose a position">
            {PUZZLES.map((p, i) => (
              <button key={p.after} type="button" aria-pressed={i === number} onClick={() => open(i)}>{`Position ${i + 1}`}</button>
            ))}
          </div>

          <h3>{puzzle.title}</h3>
          <div className="result" aria-live="polite">
            {move ? (
              <>
                <p><b>{move.san}</b> <span className={`tag ${tag}`}>{verdict}</span></p>
                <p>
                  {`Stockfish's score is now ${move.score}, and White's winning chance is ${move.chance}%.`}
                  {move.replySan && ` The red arrow shows White's best reply, ${move.replySan}.`}
                </p>
                {played === puzzle.best && <p>{puzzle.why}</p>}
              </>
            ) : (
              <>
                <p>{puzzle.prompt}</p>
                <p className="hint">{picked ? "Now choose one of the marked squares." : "Click a black piece to see where it can go."}</p>
              </>
            )}
          </div>

          <div className="try-buttons">
            {move && <button type="button" onClick={() => setPlayed(null)}>Try another move</button>}
            {played !== puzzle.best && <button type="button" onClick={() => { setPicked(null); setPlayed(puzzle.best); }}>Show the best move</button>}
            {played === puzzle.best && number < PUZZLES.length - 1 && <button type="button" className="main" onClick={() => open(number + 1)}>Next position</button>}
          </div>
          <p className="own">Want this for your own games? <a href={REPO}>Get started free</a></p>
        </div>
      </div>
    </section>
  );
}
