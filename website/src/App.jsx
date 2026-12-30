import Demo from "./Demo.jsx";
import Install from "./Install.jsx";
import { AppPicture, EnginePicture, Icon, ServerPicture } from "./Pictures.jsx";
import Video from "./Video.jsx";
import { FAQ } from "./faq.js";
import { REPO, SITE } from "./links.js";
import pieces from "../video/pieces.svg?raw";

// Facts for search engines. prerender.mjs adds them to the page.
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Chess Claude Plugin",
      description: "A free chess game review plugin for Claude. Stockfish finds the mistakes and Claude explains them.",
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
      thumbnailUrl: `${SITE}chess-review.jpg`,
      contentUrl: `${SITE}chess-review.mp4`,
      uploadDate: "2026-12-30T00:00:00Z",
      duration: "PT26S",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    },
  ],
};

export default function App() {
  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: pieces }} />

      <a className="skip" href="#main">Skip to content</a>

      <header className="nav">
        <div className="nav-in">
          <a className="brand" href="#main"><img src="./favicon.svg" alt="" width="24" height="24" />Chess Claude Plugin</a>
          <nav aria-label="Main">
            <a href="#video">Watch</a>
            <a href="#how">How it works</a>
            <a href="#install">Install</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="btn btn-s" href={REPO}>Get plugin</a>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <p className="pill"><b>Free</b> No API key needed</p>
          <h1>Free chess game review <strong>plugin</strong> for <span className="claude-name">Claude</span></h1>
          <p className="lead">Bring your latest game from chess.com. Stockfish finds your mistakes and Claude explains them, so you don't have to pay for a review plan.</p>
          <a className="btn" href={REPO}>Get plugin</a>
          <ul className="built">
            <li><Icon name="server" />MCP server</li>
            <li><Icon name="app" />MCP App</li>
            <li><Icon name="chat" />Runs inside Claude</li>
          </ul>
          <p className="under">Works with Claude Desktop on Windows, Mac and Linux.</p>

          <Demo />
          <p className="fine">This is the plugin's real board, with a sample game. The chat replies were written for this demo.</p>
        </section>

        <Video />

        <section id="how" className="wrap">
          <h2>More than a chess board</h2>
          <p className="sub">An MCP server does the work, an MCP App shows it, and it all runs inside <span className="claude-name">Claude</span>.</p>
          <ol className="cards">
            <li>
              <div className="pic"><ServerPicture /></div>
              <h3>Type /chess</h3>
              <p>Claude calls an MCP server on your computer, which gets your latest chess.com game and runs the engine.</p>
            </li>
            <li>
              <div className="pic"><EnginePicture /></div>
              <h3>Stockfish checks every move</h3>
              <p>It scores each position, finds the better move, and marks your blunders, mistakes and great moves.</p>
            </li>
            <li>
              <div className="pic"><AppPicture /></div>
              <h3><span className="claude-name">Claude</span> explains it</h3>
              <p>The board is a live MCP App. Try a move or draw a plan, and Claude checks it with Stockfish.</p>
            </li>
          </ol>
        </section>

        <section id="install" className="wrap">
          <h2>Install the plugin</h2>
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
          <a className="btn" href={REPO}>Get plugin</a>
        </section>
      </main>

      <footer>
        <div className="foot">
          <span className="brand"><img src="./favicon.svg" alt="" width="24" height="24" />Chess Claude Plugin</span>
          <nav aria-label="Footer">
            <a href="#how">How it works</a><a href="#install">Install</a><a href="#faq">FAQ</a><a href={REPO}>GitHub</a><a href={`${REPO}/blob/main/LICENSE`}>MIT License</a><a href="./licenses.txt">Third-party licenses</a>
          </nav>
          <p>Chess Claude Plugin is an independent project. It is not affiliated with or endorsed by chess.com, Stockfish or Anthropic.</p>
        </div>
      </footer>
    </>
  );
}
