import { Arrow, Board, xy } from "./Board.jsx";
import Demo from "./Demo.jsx";
import Install from "./Install.jsx";
import { FAQ } from "./faq.js";
import { MOVES } from "./game.js";
import { REPO, SITE } from "./links.js";
import pieces from "./pieces.svg?raw";

// Facts for search engines. prerender.mjs adds them to the page.
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "chess-coach-claude",
      description: "Free chess game reviews inside Claude. Stockfish finds the mistakes and Claude explains them.",
      url: SITE,
      downloadUrl: REPO,
      image: `${SITE}og.png`,
      applicationCategory: "GameApplication",
      operatingSystem: "Windows, macOS, Linux",
      softwareRequirements: "Claude Desktop, Python 3.11 or newer, Stockfish",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    },
  ],
};

// The position after 28. Ra6, where Black can win
const MISSED = MOVES[54].position;
const ROOK_MOVES = ["d2", "d1", "d4", "d5", "d6", "d7", "d8", "c3", "b3", "a3", "e3", "f3", "g3", "h3"];

function BestPicture() {
  return (
    <Board position={MISSED} label="The best move, bishop to b4, shown as an arrow">
      <Arrow from="f8" to="b4" color="#1f8a4c" />
    </Board>
  );
}

function TryPicture() {
  const [x, y] = xy("d3");
  return (
    <Board position={MISSED} label="A selected rook with dots on the squares it can move to">
      <rect x={x + 2} y={y + 2} width="41" height="41" fill="none" stroke="#1c38ea" strokeWidth="4" />
      {ROOK_MOVES.map((square) => (
        <circle key={square} cx={xy(square)[0] + 22.5} cy={xy(square)[1] + 22.5} r="7" fill="#1c38ea" opacity=".6" />
      ))}
    </Board>
  );
}

// A plan: move 1 is the bishop check, move 2 takes the rook
const PLAN = [["f8", "b4"], ["b7", "a6"]];

function DrawPicture() {
  return (
    <Board position={MISSED} label="A plan drawn as two arrows, numbered 1 and 2">
      {PLAN.map(([from, to]) => <Arrow key={from} from={from} to={to} color="#1c56ea" />)}
      {PLAN.map(([from, to], i) => {
        const [x1, y1] = xy(from), [x2, y2] = xy(to);
        const part = Math.min(0.5, 28 / Math.hypot(x2 - x1, y2 - y1));
        const x = x1 + (x2 - x1) * part + 22.5, y = y1 + (y2 - y1) * part + 22.5;
        return (
          <g key={from}>
            <circle cx={x} cy={y} r="9.5" fill="#10131b" stroke="#1c56ea" strokeWidth="2.7" />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">{i + 1}</text>
          </g>
        );
      })}
    </Board>
  );
}

export default function App() {
  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: pieces }} />

      <a className="skip" href="#main">Skip to content</a>

      <header className="nav">
        <div className="nav-in">
          <a className="brand" href="#main"><img src="./favicon.svg" alt="" width="24" height="24" />chess-coach-claude</a>
          <nav aria-label="Main">
            <a href="#how">How it works</a>
            <a href="#features">What you get</a>
            <a href="#install">Install</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="btn btn-s" href={REPO}>Get started</a>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <p className="pill"><b>Free</b> No API key needed</p>
          <h1>Free chess game review, using Claude</h1>
          <p className="lead">Stockfish finds your mistakes and Claude explains them, so you don't have to pay for a game review plan.</p>
          <a className="btn" href={REPO}>Get started</a>
          <p className="under">Works with Claude Desktop on Windows, Mac and Linux</p>

          <Demo />
          <p className="fine">A real game with the names removed. The moves and scores come from Stockfish, and the replies were written for this demo. Plus scores favor White, and you're playing Black.</p>
        </section>

        <section id="how" className="wrap">
          <h2>From your last game to your biggest mistake</h2>
          <div className="duo">
            <article className="big blue">
              <h3>Type <kbd>/chess</kbd> and your username</h3>
              <p>chess-coach-claude gets your latest public chess.com game, and Stockfish checks every move. It usually takes 10 to 30 seconds.</p>
              <div className="wave" role="img" aria-label="White's winning chances after each of the 75 moves in the sample game">
                {MOVES.map((m, i) => <i key={i} style={{ height: `${m.chance}%` }} />)}
              </div>
              <div className="cmd" aria-hidden="true"><span>/chess your_username</span><svg viewBox="0 0 20 20"><path d="M15 5v5a2 2 0 0 1-2 2H5m3-3-3 3 3 3" /></svg></div>
            </article>
            <article className="big pale">
              <h3>Claude explains what went wrong</h3>
              <p>You get a short summary of your weaknesses and what your opponent exploited. Then ask anything you like.</p>
              <div className="mini-chat">
                <p className="you">What should I have played?</p>
                <p className="claude">28... Bb4+. After 29. Ke2 Rd2+ 30. Kf3, your bishop takes the rook on a6.</p>
              </div>
            </article>
          </div>
        </section>

        <section id="features" className="wrap">
          <h2>A board you can ask questions about</h2>
          <p className="sub">The review opens in Claude, so you can point at a position instead of describing it.</p>
          <div className="four">
            <article className="card">
              <div className="pic"><BestPicture /></div>
              <p><strong>Show best.</strong> See the move Stockfish would have played, drawn on the board.</p>
            </article>
            <article className="card">
              <div className="pic"><TryPicture /></div>
              <p><strong>Try a move.</strong> Play your own idea, then ask Claude what's wrong with it.</p>
            </article>
            <article className="card">
              <div className="pic"><DrawPicture /></div>
              <p><strong>Draw a plan.</strong> Drag pieces to draw numbered moves, then ask Claude if your plan works.</p>
            </article>
            <article className="card">
              <div className="pic">
                <ul className="moments">
                  <li><span>13... c5</span><span className="tag blunder">Blunder</span><small>Better was g5</small></li>
                  <li><span>28... Rb3</span><span className="tag blunder">Blunder</span><small>Better was Bb4+</small></li>
                  <li><span>30... Bd6</span><span className="tag mistake">Mistake</span><small>Better was Bb4+</small></li>
                </ul>
              </div>
              <p><strong>Skip to key moments.</strong> Jump straight to the blunders, mistakes and great moves.</p>
            </article>
          </div>
        </section>

        <section id="install" className="wrap">
          <h2>Set it up on your computer</h2>
          <p className="sub">You'll use a terminal for two commands. Everything else is a download and a restart.</p>
          <div className="setup">
            <Install />
            <div className="needs">
              <article className="need"><h3>Claude Desktop</h3><p>Install <a href="https://claude.com/download">the desktop app</a> and open it once. The Claude website and phone apps won't work.</p></article>
              <article className="need"><h3>Python 3.11+</h3><p>Free from <a href="https://www.python.org/downloads/">python.org</a>. It runs the setup and the review.</p></article>
              <article className="need"><h3>Stockfish</h3><p>The free chess engine that scores every move. Step 1 installs it.</p></article>
            </div>
          </div>
        </section>

        <section id="faq" className="faq">
          <h2>Frequently asked questions</h2>
          {FAQ.map(([question, answer], i) => (
            <details key={question} open={i === 0}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>

        <section className="end">
          <div className="end-in">
            <div>
              <h2>Review your last game today.</h2>
              <a className="btn" href={REPO}>Get started</a>
            </div>
            <div className="tiles" aria-hidden="true">
              <svg className="t1" viewBox="0 0 45 45"><use href="#wn" /></svg>
              <svg className="t2" viewBox="0 0 45 45"><use href="#wp" /></svg>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="foot">
          <span className="brand"><img src="./favicon.svg" alt="" width="24" height="24" />chess-coach-claude</span>
          <nav aria-label="Footer">
            <a href="#how">How it works</a><a href="#install">Install</a><a href="#faq">FAQ</a><a href={REPO}>GitHub</a><a href="./licenses.txt">Licenses</a>
          </nav>
          <p>chess-coach-claude is an independent project. It is not affiliated with or endorsed by chess.com, Stockfish or Anthropic.</p>
        </div>
      </footer>
    </>
  );
}
