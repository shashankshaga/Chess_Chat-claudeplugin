# Chess Claude Plugin

A local MCP server that reviews your latest chess.com game inside Claude. Stockfish does the chess calculation, an interactive board shows the game, and Claude explains the key moments in plain words.

Claude must never judge a move without engine data.

## How it works

1. The user asks Claude to analyze their latest game and gives their chess.com username.
2. Claude calls `analyze_game`.
3. The server gets the game from the chess.com public API.
4. Stockfish scores the position before and after every move.
5. Claude gets a short report of the key moments. The board page gets every move.
6. The board opens in the chat, and Claude coaches the user through the game.

## Files

| File | Job |
|---|---|
| `server/main.py` | Starts the MCP server, talks to chess.com, defines the tools |
| `server/analysis.py` | Finds Stockfish, scores each move, tags mistakes, works out accuracy |
| `server/board.py` | Registers the board page as an MCP App resource |
| `server/board.html` | The review page: HTML, CSS and JavaScript in one file, no dependencies |
| `skills/chess/SKILL.md` | The `/chess` command and the coaching rules |
| `install.py` | Setup script for users: installs packages, finds Stockfish, adds chess-coach-claude to Claude Desktop |
| `README.md` | Install and usage steps for users |
| `docs/board.png` | Board picture for the README |
| `website/` | Source of the website (React and Vite). `npm run build` writes the finished site to `docs/` |
| `docs/` | The finished website, for GitHub Pages |
| `requirements.txt` | Pinned Python packages |
| `chess-review.html` | The original design mockup. The server does not use it |

## Tools

All are marked read-only.

- `analyze_game(username)`: the full Stockfish review of the latest game. Opens the review page.
- `get_latest_game(username)`: basic facts about the latest game.
- `check_moves(fen, moves)`: checks the player's own idea, up to 10 moves such as `e2e4`. Says why a move is illegal.
- `save_drawing(png_base64)`: only the page calls this. Keeps the last 10 pictures in memory.
- `get_drawing(drawing_id)`: lets Claude see a picture.

There is also a `chess` prompt, for apps that show MCP prompts.

## Claude's reply

The owner wants it very short: a result line, one sentence, a few bullets (weaknesses and what got exploited, or strengths and weaknesses after a win) a motivating quote, and an invitation to ask about the game. No paragraphs. The format is in `skills/chess/SKILL.md`, with a short version in the `analyze_game` docstring.

## The review page

- The page lists only `fullscreen` in `availableDisplayModes`, and `board.py` sets `preferredDisplayMode: "fullscreen"`. Together they ask Claude to open the page in the side panel. With `inline` also listed, the owner had to open it by hand. Claude can still show it in the chat where there is no side panel.
- The page is always dark, whatever theme Claude uses. Its design matches the demo on the website (`website/src/Demo.jsx`): same pieces, colors and layout. Change both together. There is no coach character or summary screen any more.
- It opens on the player's biggest mistake. `showBest` (on by default) draws the green arrow.
- The score next to each move is short: `+1.5`, `-1.0`, `M3`, `-M3`, and `1-0` or `0-1` after checkmate.
- In `draw` mode only legal moves can be drawn. Each becomes a numbered arrow. A plan can skip the other side's turns.
- The page has three modes: `review`, `try` and `draw`. `render()` draws the current one.
- Claude only accepts **text** in `ui/message`. That is why a drawing goes to the server first and the message carries a `drawing_id`. The message also lists the numbered moves, in case the picture is lost.
- Claude may ask the user to allow a message, or place it in the message box. The page cannot skip that.
- The move rules in the page were checked against the `chess` library on 5,242 positions. Pawns always promote to a queen.
- The chess pieces are by Colin M.L. Burnett (BSD license, in `server/licenses.txt`). Do not copy chess.com's characters, icons or logo.

"Latest game" means the newest finished standard chess game that reached move 5. This skips variants and abandoned games. It also skips real games that ended before move 5.

`analyze_game` returns two things:

- `content`: the short report for Claude (game, opening, accuracy, key moments).
- `structured_content`: the game facts plus every move, for the page.

`COACH_FIELDS` and `BOARD_FIELDS` in `main.py` choose which move fields go to each.

## Scoring

Engine scores are turned into a winning chance from 0 to 100. A move's `loss` is how much winning chance it gave up.

| Tag | Rule |
|---|---|
| `blunder` | Lost 20 points or more |
| `mistake` | Lost 10 to 20 points |
| `best` | Played the engine's top move, and the second-best move was at least 20 points worse |

- Evals are in pawns from White's side: `+1.50` is good for White, `-1.50` is good for Black.
- `#+3` means White can force mate in 3. `#-3` means Black can.
- Accuracy uses Lichess's published formulas, so it will not match chess.com's number.
- `SECONDS_PER_MOVE` in `analysis.py` sets the speed. At 0.15, a 152-move (76 per side) game takes about 25 seconds.

## Setup

Users run `python install.py`, as described in the README. These are the manual steps.

Needs Python 3.11 or newer and Stockfish. Stockfish is not included in this project. On Windows:

```powershell
winget install Stockfish.Stockfish
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
```

The server looks for Stockfish in this order:

1. The `STOCKFISH_PATH` environment variable
2. A `stockfish` command on PATH
3. `stockfish-windows-x86-64-universal` on PATH (the name winget may leave it with)

### Claude Desktop

Add this under **Settings → Developer → Edit Config**, using full paths, then quit and reopen Claude Desktop:

```json
{
  "mcpServers": {
    "chess-coach-claude": {
      "command": "C:\\path\\to\\project\\.venv\\Scripts\\python.exe",
      "args": ["C:\\path\\to\\project\\server\\main.py"],
      "env": { "STOCKFISH_PATH": "C:\\path\\to\\stockfish.exe" }
    }
  }
}
```

### Claude Code

```powershell
claude mcp add chess-coach-claude -s user -e STOCKFISH_PATH="C:\path\to\stockfish.exe" -- "C:\path\to\project\.venv\Scripts\python.exe" "C:\path\to\project\server\main.py"
```

## Rules for changing the code

- Never use `print()` in the server. It talks to Claude over stdout, and extra text can corrupt the messages.
- Raise `ToolError` with a message Claude can act on, such as "user not found".
- Keep docstrings as the first thing inside a tool function. Claude reads them as the tool's description.
- Use `MCPServer`, not `FastMCP`. The class was renamed in version 2 of the `mcp` package.
- Make chess.com requests one at a time. The User-Agent names the app and must not contain a personal email.
- Do not use chess.com's name or logo as this project's branding.
- Keep the board simple. In `board.html`, show data with `textContent`, never `innerHTML`.
- Keep secrets, `.venv` and `.pgn` files out of git.

## Troubleshooting

- **"Connection closed"**: the server probably crashed while starting. Run `.venv\Scripts\python.exe server\main.py` to see the error. If it just waits, it is working. Press Ctrl+C to stop it.
- **"Stockfish not found"**: set `STOCKFISH_PATH`, or restart the app if Stockfish was installed while it was open.

## Status

Tested: every tool through an MCP client, `install.py` on Windows, and the review page in Chrome inside a simulated Claude window (every move, trying moves, drawing plans, messages, narrow and wide panels).

The owner has the page running in Claude Desktop. Not confirmed there yet: opening on the side by itself, messages and drawings. Nothing is tested on Mac or Linux.

Known limit: obvious recaptures can be tagged `best`.

## Decisions

- **Local, not hosted.** Everything runs on the user's computer, so there is no server to pay for. It does not work on the Claude website or on phones.
- **MCP App, not a `review.html` file.** The board appears in the chat instead of being written to disk.
- **Share through GitHub.** As of December 2026, Anthropic's directory does not accept standalone local servers, and Claude chat ignores local servers inside plugins. The directory policy also asks developers to verify that they own or control the APIs they connect to, which is an open question for chess.com.

## Next steps

1. Connect to Claude Desktop and check the board there.
2. Test `/chess`, the side panel, trying moves and drawing in Claude Desktop.
3. Add an MIT license. The README and `install.py` are written; `install.py` is tested on Windows only.
4. Publish on GitHub.
5. Later: a small website, `.mcpb` packaging for easier installs, and patterns across many games.

---

# Context from the build chat

This covers 29 and 30 December 2026. It is a summary, not a transcript. A new session should read it before doing anything.

## How to work with the project owner

- This is a learning project. They want to understand how MCP servers, MCP Apps, skills and plugins work.
- **Default: do not write project files.** Give the code in chat, explain it, and let them type it. They said this twice.
- The exception so far: on 30 December they said "add it urself" for the board code, then asked for this file. They have not said whether that applies to later steps, so ask if it is unclear.
- Explain in plain words, with small examples, one step at a time.
- Test code before giving it to them. Use a temporary folder outside the project.
- When they say they are done, run their real files. The usual problems have been files not created yet, files in the wrong folder, and small typos such as `readOnlyHints`.
- They want the board to look very clean and simple.

## How the plan changed

1. **Original plan:** a Claude Code plugin with an `/analyze` command that writes `review.html` and opens it in the side panel.
2. **Latest game only:** they wanted only their latest game. `get_recent_games` became `get_latest_game`, and `get_stats` was dropped.
3. **Claude chat:** they clarified that they want an MCP server, a skill and an MCP App with an interactive board next to the chat. The board replaced `review.html`.
4. **Sharing:** they first asked about Anthropic's directory. After looking at the rules and hosting costs, they suggested a GitHub repo with clear steps, so chess fans can run it locally. They would also like a small free website.

## What happened, in order

1. Built `get_latest_game` and tested it.
2. Built `analysis.py` and `analyze_game`.
3. Connected the server to Claude Code. It failed at first because `analysis.py` did not exist yet.
4. Another Claude chat reported problems: the server was only registered for one folder, Stockfish was not found, an abandoned 1-move game was picked, and a docstring was in the wrong place. The code problems are fixed.
5. Built the board as an MCP App, tested it and added it to the project.

## Findings worth keeping

- **Stockfish on this PC:** winget installed it without creating a `stockfish` command. The program is at `%LOCALAPPDATA%\Microsoft\WinGet\Packages\Stockfish.Stockfish_Microsoft.Winget.Source_8wekyb3d8bbwe\stockfish\stockfish-windows-x86-64-universal.exe`. Use the full path in `STOCKFISH_PATH`.
- **Tool output:** returning a plain `dict` from `analyze_game` sent Claude about 33,000 characters and gave the board no structured data. That is why it returns a `CallToolResult`. Claude's part is now about 8,000 to 9,000 characters for a long game.
- **Linking a tool to the board:** `meta={"ui": {"resourceUri": BOARD_URI}}` on a normal `@mcp.tool` is enough, as long as the page is registered through `Apps` and passed in `extensions=[apps]`.
- **Where the board can appear:** Claude's docs list the conversation, a side panel and full screen, on web and desktop. The side panel is not available in every organization or conversation.
- **Hosting, if it is ever needed:** on 30 December, small always-on servers cost about $6 to $7 a month. Google Cloud Run's free amount would cover an estimated 9,000 games a month, at 20 seconds, 1 CPU and 1 GB of memory per game.
- **Website:** GitHub Pages is free. Ranking for "free chess analyzer" is unlikely. Phrases such as "chess coach for Claude" are more realistic.

## Concepts already explained

- Tools, resources and prompts. Prompts and resources were judged unnecessary here, apart from the board page.
- Local (stdio) and remote (HTTP) servers, and where the code runs.
- What docstrings are for, and why their position matters.
- Discovery, `tools/list` and `tools/call`. The `mcp` library handles these messages.
- Why "Connection closed" usually means the script crashed.

## Where things stood on 30 December 2026

- Version 0.2 renamed the project to `chess-coach-claude` and added `/chess`, the side panel, the animated coach, trying moves and drawing.
- The GitHub repo still had its old name, so the README links use that name.
- Installs made before the rename use the name `chess-coach`. Running `install.py` again updates Claude Desktop. Claude Code needs the old one removed and the new one added.
- The app and the website are on GitHub.
