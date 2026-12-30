import Demo from "./Demo.jsx";
import Install from "./Install.jsx";
import { BestPicture, Icon, PlanPicture, TryPicture } from "./Pictures.jsx";
import Sprinkles from "./Sprinkles.jsx";
import Video from "./Video.jsx";
import { FAQ } from "./faq.js";
import { REPO, SITE } from "./links.js";
import pieces from "../video/pieces.svg?raw";

// Facts for search engines. prerender.mjs adds them to the page.
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: "Chess Claude MCP", alternateName: "Chess Claude Plugin", url: SITE },
    {
      "@type": "SoftwareApplication",
      name: "Chess Claude MCP",
      alternateName: "Chess Claude Plugin",
      description: "A free chess plugin and MCP server that lets Claude review your chess.com games. Stockfish finds the mistakes and Claude explains them.",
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
      thumbnailUrl: `${SITE}claude-chess-review.jpg`,
      contentUrl: `${SITE}claude-chess-review.mp4`,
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
          <a className="brand" href="#main"><img src="./favicon.svg" alt="" width="24" height="24" />Chess Claude MCP</a>
          <nav aria-label="Main">
            <a href="#video">Watch</a>
            <a href="#features">Features</a>
            <a href="#install">Install</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="btn btn-s" href={REPO}>Get plugin</a>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <Sprinkles spots="hero" />
          <p className="pill"><b>Free</b> No API key needed</p>
          <h1>Review <span className="chesscom">chess.com</span> games for free <span className="line">in <span className="claude-name">Claude</span> with this <span className="golden">MCP server</span></span></h1>
          <p className="lead">A free chess plugin for Claude that works with your plan. Type <b className="slash">/chess</b> after a game to see what went wrong and what to play instead.</p>
          <a className="btn" href={REPO}>Get plugin</a>
          <ul className="built">
            <li><Icon name="server" />MCP server</li>
            <li><Icon name="app" />MCP App</li>
            <li><Icon name="chat" />Runs inside Claude</li>
          </ul>
          <p className="under">Works with Claude Desktop on Windows, Mac and Linux.</p>

          <Demo />
          <p className="fine">This is the MCP server's real board, with a sample game. The chat replies were written for this demo.</p>
        </section>

        <Video />

        <section id="features" className="wrap">
          <Sprinkles />
          <h2>Finish your game on <span className="chesscom">chess.com</span>, then bring it to <span className="claude-name">Claude</span></h2>
          <p className="sub">No need to pay extra for game reviews when you can do it here.</p>
          <ul className="cards">
            <li>
              <div className="pic"><BestPicture /></div>
              <h3>See the better move</h3>
              <p>Stockfish checks every move and marks your blunders, mistakes and great moves.</p>
            </li>
            <li>
              <div className="pic"><TryPicture /></div>
              <h3>Try your own idea</h3>
              <p>Play the move you had in mind, and Claude tells you if it works and why.</p>
            </li>
            <li>
              <div className="pic"><PlanPicture /></div>
              <h3>Draw a plan</h3>
              <p>Drag pieces to draw a few moves in a row, then ask Claude what it thinks.</p>
            </li>
          </ul>
        </section>

        <section id="install" className="wrap">
          <Sprinkles />
          <h2>Install the <span className="golden">MCP server</span></h2>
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
          <Sprinkles />
          <h2>Review your last game <span className="golden">for free</span> with <span className="claude-name">Claude</span></h2>
          <a className="btn" href={REPO}>Get plugin</a>
        </section>
      </main>

      <footer>
        <div className="foot">
          <span className="brand"><img src="./favicon.svg" alt="" width="24" height="24" />Chess Claude MCP</span>
          <nav aria-label="Footer">
            <a href="#features">Features</a><a href="#install">Install</a><a href="#faq">FAQ</a><a href={REPO}>GitHub</a><a href={`${REPO}/blob/main/LICENSE`}>MIT License</a><a href="./licenses.txt">Third-party licenses</a>
          </nav>
          <p>Chess Claude MCP is an independent project. It is not affiliated with or endorsed by chess.com, Stockfish or Anthropic.</p>
        </div>
      </footer>
    </>
  );
}
