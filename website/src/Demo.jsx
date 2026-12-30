import { useEffect, useRef, useState } from "react";
import { Arrow, Board } from "./Board.jsx";
import { KEYS, MOMENTS, MOVES, START } from "./game.js";

const TAGS = { blunder: "Blunder", mistake: "Mistake", best: "Great move" };
const GRAPH = [50, ...MOVES.map((m) => m.chance)].map((chance, i) => `${i},${100 - chance}`).join(" ");

export default function Demo() {
  const [{ at, slide }, setPlace] = useState({ at: 56, slide: false });
  const [showBest, setShowBest] = useState(true);
  const [moment, setMoment] = useState(56);
  const [asked, setAsked] = useState([]);
  const log = useRef(null);

  const current = MOVES[at - 1];
  const wrong = current?.tag === "blunder" || current?.tag === "mistake";
  const { opening, questions } = MOMENTS[moment];

  function goTo(number) {
    const next = Math.max(0, Math.min(number, MOVES.length));
    if (next === at) return;
    setPlace({ at: next, slide: next === at + 1 });
    if (MOMENTS[next]) {
      setMoment(next);
      setAsked([]);
    }
  }

  function onKeyDown(event) {
    if (event.target.type === "range" || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    goTo(at + (event.key === "ArrowRight" ? 1 : -1));
  }

  useEffect(() => {
    log.current.scrollTop = asked.length ? log.current.scrollHeight : 0;
  }, [asked]);

  return (
    <div className="stage" role="group" aria-label="Sample game review" onKeyDown={onKeyDown}>
      <div className="floor" aria-hidden="true" />

      <div className="review">
        <div className="bar-top"><span>You vs Opponent</span><span>Accuracy 79.5% vs 85.4%</span></div>
        <div className="boardrow">
          <div className="evalbar" aria-hidden="true"><i style={{ height: `${current ? current.chance : 50}%` }} /></div>
          <div className="board">
            <Board
              position={current ? current.position : START}
              from={current?.from}
              to={current?.to}
              slide={slide}
              label={current ? `Position after ${current.move}` : "Starting position"}
            >
              {showBest && wrong && <Arrow from={current.bestFrom} to={current.bestTo} color="#1f8a4c" />}
            </Board>
          </div>
        </div>
        <div className="status">
          <p id="status" aria-live="polite">
            <b>{current ? current.move : "Start"}</b>{" "}
            {current?.tag && <span className={`tag ${current.tag}`}>{TAGS[current.tag]}</span>}
          </p>
          <p id="better">{current && (wrong ? `Better was ${current.best}` : `Score ${current.score}`)}</p>
        </div>
        <div className="graph">
          <svg viewBox="0 0 75 100" preserveAspectRatio="none" aria-hidden="true">
            <polygon points={`0,100 ${GRAPH} 75,100`} fill="#dfe6f4" />
          </svg>
          <input
            id="scrub"
            type="range"
            min="0"
            max={MOVES.length}
            value={at}
            onChange={(event) => goTo(Number(event.target.value))}
            aria-label="Move in the game"
            aria-valuetext={current ? current.move + (current.tag ? `, ${TAGS[current.tag].toLowerCase()}` : "") : "Start"}
          />
        </div>
        <div className="controls">
          <button id="back" type="button" aria-label="Previous move" disabled={at === 0} onClick={() => goTo(at - 1)}>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4 6 10l6 6" /></svg>
          </button>
          <button id="next" type="button" aria-label="Next move" disabled={at === MOVES.length} onClick={() => goTo(at + 1)}>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m8 4 6 6-6 6" /></svg>
          </button>
          <button id="best" type="button" aria-pressed={showBest} onClick={() => setShowBest(!showBest)}>Show best</button>
          <button id="key" type="button" className="main" onClick={() => goTo(KEYS.find((k) => k > at) ?? KEYS[0])}>
            Next key moment
          </button>
        </div>
      </div>

      <div className="chat">
        <div className="chat-cmd"><span>/chess your_username</span></div>
        <div className="log" id="log" ref={log} aria-live="polite">
          <p className="you">{`Explain ${MOVES[moment - 1].move}`}</p>
          <p className="claude">{opening}</p>
          {asked.flatMap((i) => [
            <p key={`q${i}`} className="you">{questions[i][0]}</p>,
            <p key={`a${i}`} className="claude">{questions[i][1]}</p>,
          ])}
        </div>
        <div className="asks" id="asks">
          {questions.map(([question], i) => (
            <button
              key={`${moment}-${i}`}
              type="button"
              aria-disabled={asked.includes(i) || undefined}
              onClick={() => !asked.includes(i) && setAsked([...asked, i])}
            >
              {question}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
