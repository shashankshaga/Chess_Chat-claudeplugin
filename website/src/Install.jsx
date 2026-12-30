import { useEffect, useRef, useState } from "react";
import { ZIP } from "./links.js";

const QUIT = "Quit it completely, then open it again.";
const SYSTEMS = {
  win: {
    name: "Windows",
    stockfish: "winget install Stockfish.Stockfish",
    setup: "python install.py",
    quit: "Quit it from the icon near the clock, because closing the window isn't enough. Then open it again.",
  },
  mac: { name: "Mac", stockfish: "brew install stockfish", note: "This needs Homebrew, from brew.sh.", setup: "python3 install.py", quit: QUIT },
  linux: { name: "Linux", stockfish: "sudo apt install stockfish", note: "This is for Ubuntu and Debian.", setup: "python3 install.py", quit: QUIT },
};

function Command({ id, text, label }) {
  const [state, setState] = useState("Copy");
  const code = useRef(null);

  useEffect(() => {
    if (state === "Copy") return;
    const timer = setTimeout(() => setState("Copy"), 1600);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("Copied");
    } catch {
      getSelection().selectAllChildren(code.current);
      setState("Selected");
    }
  }

  return (
    <div className="code">
      <code id={id} ref={code}>{text}</code>
      <button type="button" data-copy aria-label={state === "Copy" ? label : state} onClick={copy}>{state}</button>
    </div>
  );
}

export default function Install() {
  const [system, setSystem] = useState("win");
  const { stockfish, note, setup, quit } = SYSTEMS[system];

  // Start on the visitor's own system
  useEffect(() => {
    const agent = navigator.userAgent;
    if (/Mac|iPhone|iPad/.test(agent)) setSystem("mac");
    else if (/Linux/.test(agent) && !/Android/.test(agent)) setSystem("linux");
  }, []);

  return (
    <div className="panel">
      <div className="term">
        <div className="os" role="group" aria-label="Your computer">
          {Object.entries(SYSTEMS).map(([id, { name }]) => (
            <button key={id} type="button" data-os={id} aria-pressed={id === system} onClick={() => setSystem(id)}>{name}</button>
          ))}
        </div>
        <ol>
          <li>
            <h3>Install Stockfish</h3>
            <Command id="cmd-sf" text={stockfish} label="Copy the Stockfish command" />
            {note && <p>{note}</p>}
          </li>
          <li>
            <h3>Download chess-coach-claude</h3>
            <p><a href={ZIP}>Download the ZIP</a> and extract it somewhere you'll keep it. Claude runs it from that folder.</p>
          </li>
          <li>
            <h3>Run the setup in that folder</h3>
            <Command id="cmd-py" text={setup} label="Copy the setup command" />
          </li>
          <li>
            <h3>Restart Claude Desktop</h3>
            <p id="quit">{quit}</p>
          </li>
          <li>
            <h3>Add the /chess command</h3>
            <p>In Claude Desktop's Skills settings, choose Add, then Upload skill, and pick <code>chess-skill.zip</code> from the folder.</p>
          </li>
        </ol>
      </div>
    </div>
  );
}
