import { Arrow, Board } from "./Board.jsx";
import Demo from "./Demo.jsx";
import Install from "./Install.jsx";
import Video from "./Video.jsx";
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
      license: `${REPO}/blob/main/LICENSE`,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@type": "VideoObject",
      name: "Claude reviews a chess.com game",
      description: "A player gives Claude their chess.com username. Stockfish checks every move, and Claude explains the biggest mistake.",
      thumbnailUrl: `${SITE}review.jpg`,
      contentUrl: `${SITE}review.mp4`,
      uploadDate: "2026-12-30T00:00:00Z",
      duration: "PT26S",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    },
  ],
};

// The position after 28. Ra6, where Black can win
const MISSED = MOVES[54].position;
const SHEET_TAGS = { blunder: "Blunder", mistake: "Mistake", best: "Great move" };

// Moves 26 to 30 of the sample game, laid out like a paper scoresheet
function Scoresheet() {
  const cell = (m) => (
    <td>
      {m.move.replace(/^\d+\.+ /, "")}
      {m.tag && <span className={`tag ${m.tag}`}>{SHEET_TAGS[m.tag]}</span>}
    </td>
  );
  return (
    <div className="sheet">
      <table>
        <caption>Part of the sample game, with an example note</caption>
        <thead><tr><th scope="col">Move</th><th scope="col">White</th><th scope="col">Black (you)</th></tr></thead>
        <tbody>
          {[26, 27, 28, 29, 30].map((n) => (
            <tr key={n} className={n === 28 ? "turn" : undefined}>
              <th scope="row">{n}</th>
              {cell(MOVES[n * 2 - 2])}
              {cell(MOVES[n * 2 - 1])}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="note">
        <p><span className="claude-name">Claude</span> on move 28</p>
        <p>You had a win here. 28... Bb4+ is check, and after 29. Ke2 Rd2+ 30. Kf3, your bishop takes the rook on a6.</p>
      </div>
    </div>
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
            <a href="#video">Watch</a>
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
          <h1>Free chess game review, using <span className="claude-name">Claude</span></h1>
          <p className="lead">Bring your latest game from chess.com. Stockfish finds your mistakes and Claude explains them, so you don't have to pay for a review plan.</p>
          <a className="btn" href={REPO}>Get started</a>
          <p className="under">Works with Claude Desktop on Windows, Mac and Linux.</p>

          <Demo />
          <p className="fine">A real game with the names removed. The moves and scores come from Stockfish, and the replies were written for this demo. Plus scores favor White, and you're playing Black.</p>
        </section>

        <Video />

        <section id="how" className="wrap">
          <h2>From your last game to your biggest mistake</h2>
          <div className="how">
            <ol className="steps">
              <li>
                <h3>Type <kbd>/chess</kbd> and your username</h3>
                <p>chess-coach-claude gets your latest public chess.com game.</p>
              </li>
              <li>
                <h3>Stockfish checks every move</h3>
                <p>It finds the blunders, the mistakes and the better moves. This usually takes 10 to 30 seconds.</p>
              </li>
              <li>
                <h3><span className="claude-name">Claude</span> explains what went wrong</h3>
                <p>You get a short summary of your weaknesses and what your opponent exploited. Then ask anything you like.</p>
              </li>
            </ol>
            <Scoresheet />
          </div>
        </section>

        <section id="features" className="wrap">
          <div className="features">
            <div className="feature-board">
              <Board position={MISSED} label="The best move, bishop to b4, shown as a green arrow">
                <Arrow from="f8" to="b4" color="#1f8a4c" />
              </Board>
            </div>
            <div>
              <h2>A board you can ask <span className="claude-name">Claude</span> about</h2>
              <ul>
                <li><strong>Show best</strong> points to the better move.</li>
                <li><strong>Try a move</strong> tests your own idea.</li>
                <li><strong>Draw a plan</strong> checks a few moves in a row.</li>
                <li><strong>Ask Claude</strong> explains any move in plain words.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="install" className="wrap">
          <h2>Set it up on your computer</h2>
          <p className="sub">You'll use a terminal for two commands. Everything else is a download and a restart.</p>
          <div className="needs">
            <h3>Before you start</h3>
            <ul>
              <li><a href="https://claude.com/download">Claude Desktop</a>, opened at least once. The Claude website and phone apps won't work.</li>
              <li><a href="https://www.python.org/downloads/">Python 3.11 or newer</a>, which is free.</li>
            </ul>
          </div>
          <Install />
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
          <h2>Review your last game with <span className="claude-name">Claude</span></h2>
          <a className="btn" href={REPO}>Get started</a>
        </section>
      </main>

      <footer>
        <div className="foot">
          <span className="brand"><img src="./favicon.svg" alt="" width="24" height="24" />chess-coach-claude</span>
          <nav aria-label="Footer">
            <a href="#how">How it works</a><a href="#install">Install</a><a href="#faq">FAQ</a><a href={REPO}>GitHub</a><a href={`${REPO}/blob/main/LICENSE`}>MIT License</a><a href="./licenses.txt">Third-party licenses</a>
          </nav>
          <p>chess-coach-claude is an independent project. It is not affiliated with or endorsed by chess.com, Stockfish or Anthropic.</p>
        </div>
      </footer>
    </>
  );
}
