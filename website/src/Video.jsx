import { useEffect, useRef, useState } from "react";
import { REPO } from "./links.js";

// A looping, silent video. It loads only when it's about to be seen, and phones get a taller version.
export default function Video() {
  const video = useRef(null);
  const stopped = useRef(false); // true once the visitor presses Pause
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current;
    const name = matchMedia("(max-width: 700px)").matches ? "chess-review-phone" : "chess-review";
    element.muted = true; // browsers only autoplay silent videos
    element.poster = `./${name}.jpg`;
    element.src = `./${name}.mp4`;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) stopped.current = true;

    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) element.pause();
      else if (!stopped.current) element.play().catch(() => {});
    }, { threshold: 0.25 });
    watcher.observe(element);
    return () => watcher.disconnect();
  }, []);

  function toggle() {
    stopped.current = playing;
    if (playing) video.current.pause();
    else video.current.play().catch(() => {});
  }

  return (
    <section id="video" className="wrap">
      <h2>Watch <span className="claude-name">Claude</span> review a chess.com game</h2>
      <p className="sub">Type /chess and your username. It does the rest.</p>
      <div className="film">
        <video
          ref={video}
          loop
          muted
          playsInline
          preload="none"
          aria-label="A player types /chess and their username in a Claude chat. Stockfish checks 75 moves, the board opens on the biggest mistake, and Claude explains the better move."
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      </div>
      <button type="button" className="film-button" onClick={toggle}>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d={playing ? "M6 4h3v12H6zM11 4h3v12h-3z" : "M6 3.5v13l10.5-6.5z"} /></svg>
        {playing ? "Pause video" : "Play video"}
      </button>
      <p className="fine">A shortened recreation of a review, using a real game. <a href={REPO}>Get plugin</a></p>
    </section>
  );
}
