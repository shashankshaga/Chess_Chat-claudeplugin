import { useEffect, useRef, useState } from "react";
import { REPO } from "./links.js";

// A looping, silent video. Phones get a taller version.
// It waits on an empty chat. When the visitor reaches it, the /chess in the line above
// flies into the message box and becomes the typed command, and the video carries on from there.
const EMPTY = 0.9; // seconds into the video: the message box is empty
const TYPED = 1.55; // seconds into the video: /chess has just been typed
const FLIGHT = 1500; // milliseconds
const GOLD = ["#ffd75e", "#ffb52e", "#f29a0c", "#ffe9a3"];

const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => (1 - Math.cos(Math.PI * t)) / 2;

// Sends /chess and its sprinkles from one point to another. `layer` is an empty element over the section.
// Only transform and opacity change, so the browser can keep it smooth.
async function fly(layer, from, to, endScale) {
  const side = Math.min(190, layer.clientWidth * 0.24);
  const [x1, y1, x2, y2] = [from[0] + side, from[1] + 30, to[0] + side * 1.5, to[1] - 40]; // where the curve bends
  const at = (t) => {
    const u = 1 - t;
    return [
      u * u * u * from[0] + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * to[0],
      u * u * u * from[1] + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * to[1],
    ];
  };
  const place = ([x, y], scale) => `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
  const add = (tag, className) => {
    const node = document.createElement(tag);
    node.className = className;
    return layer.appendChild(node);
  };
  const follow = (node, delay, look) => node.animate(
    Array.from({ length: 51 }, (_, i) => {
      const { scale, opacity } = look(i / 50);
      return { transform: place(at(ease(i / 50)), scale), opacity };
    }),
    { duration: FLIGHT, delay, fill: "both" },
  );

  // a soft streak behind the word
  for (let i = 1; i <= 22; i++) {
    follow(add("i", "streak"), i * 11, (t) => ({ scale: 1 - i / 28, opacity: Math.sin(Math.PI * t) * (1 - i / 24) }));
  }
  // sprinkles that fall off along the way
  for (let i = 0; i < 64; i++) {
    const start = i / 64;
    const [x, y] = at(ease(start));
    const angle = Math.random() * Math.PI * 2, reach = 14 + Math.random() * 46;
    const away = [x + Math.cos(angle) * reach, y + Math.sin(angle) * reach + 26];
    const node = add("i", i % 4 ? "sprinkle" : "sprinkle star");
    node.style.background = GOLD[i % GOLD.length];
    const size = 0.5 + Math.random() * 0.9;
    node.animate(
      [{ transform: place([x, y], 0.2), opacity: 0 }, { transform: place([mix(x, away[0], 0.45), mix(y, away[1], 0.35)], size), opacity: 1, offset: 0.25 }, { transform: place(away, 0.1), opacity: 0 }],
      { duration: 650 + Math.random() * 500, delay: start * FLIGHT, easing: "ease-out", fill: "both" },
    );
  }
  const word = add("b", "flying-word");
  word.textContent = "/chess";
  await follow(word, 0, (t) => ({ scale: mix(1, endScale, t) + 0.75 * Math.sin(Math.PI * t), opacity: 1 })).finished;
  return word;
}

export default function Video() {
  const section = useRef(null);
  const source = useRef(null);
  const video = useRef(null);
  const glow = useRef(null);
  const layer = useRef(null);
  const stopped = useRef(true); // true until the video starts, and after the visitor presses Pause
  const visible = useRef(false);
  const phase = useRef("waiting"); // waiting, flying or done
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current;
    const name = matchMedia("(max-width: 700px)").matches ? "claude-chess-review-phone" : "claude-chess-review";
    element.muted = true; // browsers only autoplay silent videos
    element.poster = `./${name}-start.jpg`;
    element.src = `./${name}.mp4`;
    element.addEventListener("loadeddata", () => { if (phase.current !== "done") element.currentTime = EMPTY; }, { once: true });

    const watcher = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      if (!entry.isIntersecting) element.pause();
      else if (!stopped.current) element.play().catch(() => {});
    }, { threshold: 0.25 });
    watcher.observe(element);

    // load it a little early, so it's ready on arrival
    const loader = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      loader.disconnect();
      element.preload = "auto";
    }, { rootMargin: "900px 0px" });
    loader.observe(element);

    // start once the whole message box can be seen
    const arrival = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || phase.current !== "waiting") return;
      arrival.disconnect();
      send();
    }, { threshold: 1, rootMargin: "0px 0px -8% 0px" });
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) arrival.observe(glow.current);
    return () => { watcher.disconnect(); loader.disconnect(); arrival.disconnect(); };
  }, []);

  function play() {
    stopped.current = false;
    if (visible.current) video.current.play().catch(() => {});
  }

  async function send() {
    phase.current = "flying";
    const page = section.current.getBoundingClientRect();
    const film = video.current.getBoundingClientRect();
    const text = source.current.getBoundingClientRect();
    const phone = film.width < 500;
    const width = film.width * (phone ? 0.131 : 0.049); // the size of /chess in the video
    // if the line above is off the screen, come in from the top of the screen
    const from = [text.left + text.width / 2 - page.left, Math.max(text.top + text.height / 2, -30) - page.top];
    const to = [film.left + film.width * (phone ? 0.084 : 0.254) + width / 2 - page.left, film.top + film.height * 0.478 - page.top];

    source.current.animate([{ transform: "scale(1)" }, { transform: "scale(1.25)" }, { transform: "scale(1)" }], { duration: 500, easing: "ease-in-out" });
    const flight = fly(layer.current, from, to, width / text.width);
    // switch the video to the typed command just before the word lands on it
    await new Promise((done) => setTimeout(done, FLIGHT - 130));
    const ready = new Promise((done) => {
      video.current.addEventListener("seeked", done, { once: true });
      setTimeout(done, 1000); // don't wait forever on a slow connection
    });
    video.current.currentTime = TYPED;
    const word = await flight;
    await ready;

    phase.current = "done";
    glow.current.animate(
      [{ opacity: 0, transform: "scale(.985)" }, { opacity: 1, transform: "scale(1)", offset: 0.2 }, { opacity: 0, transform: "scale(1.03)" }],
      { duration: 1000, easing: "ease-out" },
    );
    play();
    word.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, delay: 40, fill: "both" });
    setTimeout(() => layer.current?.replaceChildren(), 1400); // after the last sprinkles fade
  }

  function toggle() {
    if (phase.current === "flying") return;
    if (phase.current === "waiting") {
      phase.current = "done";
      video.current.currentTime = EMPTY;
    }
    if (!playing) return play();
    stopped.current = true;
    video.current.pause();
  }

  return (
    <section ref={section} id="video" className="wrap">
      <h2><span className="golden">Stop paying</span> for game reviews. Let <span className="claude-name">Claude</span> do it.</h2>
      <p className="sub">One MCP server brings your chess.com games into Claude. Just type <b ref={source} className="slash">/chess</b>.</p>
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
        <span ref={glow} className="glow" aria-hidden="true" />
      </div>
      <button type="button" className="film-button" onClick={toggle}>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d={playing ? "M6 4h3v12H6zM11 4h3v12h-3z" : "M6 3.5v13l10.5-6.5z"} /></svg>
        {playing ? "Pause video" : "Play video"}
      </button>
      <p className="fine">A shortened recreation of a review, using a real game. <a href={REPO}>Get plugin</a></p>
      <div ref={layer} className="magic" aria-hidden="true" />
    </section>
  );
}
