import { useEffect, useRef, useState } from "react";
import { MOMENTS } from "./replies.js";

const FIRST = 56; // 28... Rb3, the biggest mistake

// Answers a question sent from the board. The board writes a longer message than we show here.
function answer(text, moves) {
  const name = text.match(/^Explain (.+?) from my latest game/)?.[1];
  const number = moves.findIndex((m) => m.move === name) + 1;
  if (!number) {
    const idea = text.match(/I wanted to try: (.+?)\. /)?.[1];
    return {
      question: idea ? `What about ${idea}?` : "Does my plan work?",
      reply: "In your own chat, Claude checks that with Stockfish. This demo only has answers about the moves in the sample game.",
    };
  }
  const m = moves[number - 1];
  const scores = `Stockfish's score went from ${m.eval_before} to ${m.eval_after}.`;
  const reply = MOMENTS[number]?.opening
    ?? (m.move.endsWith(` ${m.best_move}`) ? `That was Stockfish's top choice. ${scores}` : `Stockfish preferred ${m.best_move}. ${scores}`);
  return { question: `Explain ${name}`, reply, moment: MOMENTS[number] ? number : null };
}

// The board is the MCP server's own page, server/board.html. This component plays the part of Claude.
export default function Demo() {
  const [log, setLog] = useState([{ you: "Explain 28... Rb3", claude: MOMENTS[FIRST].opening }]);
  const [moment, setMoment] = useState(FIRST);
  const [height, setHeight] = useState(600);
  const frame = useRef(null);
  const list = useRef(null);

  useEffect(() => {
    const board = frame.current;
    let game = null;
    const send = (message) => board.contentWindow.postMessage({ jsonrpc: "2.0", ...message }, "*");

    async function onMessage(event) {
      if (event.source !== board.contentWindow || !event.data) return;
      const { id, method, params } = event.data;
      if (method === "ui/initialize") send({ id, result: { hostContext: { displayMode: "inline", availableDisplayModes: ["inline"] } } });
      else if (method === "ui/notifications/initialized") {
        game = await (await fetch("./sample-game.json")).json();
        send({ method: "ui/notifications/tool-result", params: { structuredContent: game } });
      } else if (method === "ui/notifications/size-changed") setHeight((old) => Math.max(old, params.height)); // only grows, so the page doesn't jump
      else if (method === "ui/message") {
        const { question, reply, moment: next } = answer(params.content[0].text, game.moves);
        setLog((old) => [...old, { you: question, claude: reply }]);
        setMoment(next ?? null);
        send({ id, result: {} });
      } else if (id) send({ id, result: { isError: true, content: [] } }); // saving drawings isn't part of the demo
    }

    window.addEventListener("message", onMessage);
    board.src = "./board.html"; // set here so the listener above is ready first
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    if (log.length > 1) list.current.scrollTop = list.current.scrollHeight;
  }, [log]);

  const questions = (moment ? MOMENTS[moment].questions : []).filter(([question, reply]) => !log.some((m) => m.you === question && m.claude === reply));

  return (
    <div className="stage" role="group" aria-label="Sample game review">
      <div className="floor" aria-hidden="true" />
      <iframe ref={frame} className="review" title="Game review board" style={{ height }} />
      <div className="chat">
        <div className="chat-cmd">/chess your_username</div>
        <div className="log" ref={list} aria-live="polite">
          {log.map((m, i) => [
            <p key={`y${i}`} className="you">{m.you}</p>,
            <p key={`c${i}`} className="claude">{m.claude}</p>,
          ])}
        </div>
        <div className="asks">
          {questions.map(([question, reply]) => (
            <button key={question} type="button" onClick={() => setLog([...log, { you: question, claude: reply }])}>{question}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
