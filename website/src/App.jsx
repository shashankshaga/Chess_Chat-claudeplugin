import Demo from "./Demo.jsx";
import Install from "./Install.jsx";
import Video from "./Video.jsx";
import { FAQ } from "./faq.js";
import { REPO, SITE } from "./links.js";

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
          <p className="under">Works with Claude Desktop on Windows, Mac and Linux.</p>

          <Demo />
          <p className="fine">This is the plugin's real board, with a sample game. The chat replies were written for this demo.</p>
        </section>

        <Video />

        <section id="how" className="wrap">
          <h2>How the plugin works</h2>
          <ol className="steps">
            <li>
              <h3>Type /chess</h3>
              <p>Add your username, and the plugin gets your latest chess.com game.</p>
            </li>
            <li>
              <h3>Stockfish checks it</h3>
              <p>Every move gets a score, so you can see where the game turned.</p>
            </li>
            <li>
              <h3><span className="claude-name">Claude</span> explains it</h3>
              <p>Ask about any move, try your own idea or draw a plan on the board.</p>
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
