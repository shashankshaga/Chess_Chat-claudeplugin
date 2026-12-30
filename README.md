# chess-coach-claude

Free chess game reviews inside Claude. Ask Claude to look at your latest chess.com game, and it will show the game on a board, find your biggest mistakes with Stockfish, and explain them in plain words.

**[See it in action on the website](https://shashankshaga.github.io/Chess_Chat-claudeplugin/)**

<img src="docs/board.png" alt="The chess-coach-claude board showing a blunder and the better move" width="380">

Everything runs on your own computer. You don't need an API key or your chess.com password.

## What you need

- A Windows, Mac or Linux computer (it doesn't work on phones or the Claude website)
- [Claude Desktop](https://claude.com/download), opened at least once
- [Python 3.11 or newer](https://www.python.org/downloads/)
- Stockfish, the free chess engine (step 1 below)
- The chess-coach-claude ZIP file (step 2 below)

## Install

### 1. Install Stockfish

Open a terminal (on Windows, search for **PowerShell**) and run the line for your computer:

| Computer | Command |
|---|---|
| Windows | `winget install Stockfish.Stockfish` |
| Mac (with [Homebrew](https://brew.sh)) | `brew install stockfish` |
| Linux (Ubuntu or Debian) | `sudo apt install stockfish` |

### 2. Download chess-coach-claude

1. **[Download the ZIP file](https://github.com/shashankshaga/Chess_Chat-claudeplugin/archive/refs/heads/main.zip)**.
2. Extract it. On Windows, right-click the ZIP and choose **Extract All**. Don't run anything from inside the ZIP.
3. Move the extracted folder somewhere you'll keep it, such as Documents. Claude runs chess-coach-claude from this folder, so don't delete it.

The ZIP has everything except Stockfish, Python and Claude Desktop:

| In the ZIP | What it's for |
|---|---|
| `install.py` | The setup you run in step 3 |
| `server` | The program that gets your game, analyzes it and shows the board |
| `skills` | The `/chess` command |
| `requirements.txt` | The list of Python packages the setup installs for you |
| `README.md` and `docs` | This guide and its picture |

If you use Git, you can clone it instead:

```
git clone https://github.com/shashankshaga/Chess_Chat-claudeplugin.git
```

### 3. Run the setup

Open a terminal in the chess-coach-claude folder. On Windows, open the folder that contains `install.py`, right-click an empty space and choose **Open in Terminal**. Then run:

```
python install.py
```

On Mac and Linux, use `python3 install.py`.

This installs the Python packages, finds Stockfish and adds chess-coach-claude to Claude Desktop. Your other Claude settings stay the same, and a backup is saved next to them.

### 4. Restart Claude Desktop

Quit Claude Desktop completely, then open it again. On Windows, closing the window isn't enough: right-click the Claude icon near the clock and choose **Quit**.

### 5. Add the /chess command

The setup creates a file called `chess-skill.zip` in the chess-coach-claude folder. In Claude Desktop, select **Customize** in the sidebar, then **Skills** (or **Plugins**). Choose **Add**, then **Upload skill**, and pick that file.

If you skip this step, you can ask in your own words instead: "Use chess-coach-claude to analyze my latest game. My username is YOUR_USERNAME."

## Use it

Type this in a new chat, with your chess.com username:

```
/chess YOUR_USERNAME
```

Claude gets your latest game, analyzes it and opens the review next to the chat. It may ask for permission first. The analysis usually takes 10 to 30 seconds, and longer games take longer.

If the review doesn't open by itself, select its card in the chat. The side panel isn't available in every Claude account.

The board opens on your biggest mistake, with a green arrow showing the better move.

Next to each move is a score, in pawns: `+1.5` is good for White, `-1.0` is good for Black, and `M3` means White can force checkmate in 3 moves (`-M3` for Black). The bar beside the board shows the same thing.

### The review

| Button | What it does |
|---|---|
| **Next key moment** | Jumps to the next blunder, mistake or great move |
| **Show best** | Turns the green arrow for Stockfish's move on or off |
| **Try a move** | Lets you play your own idea, then ask Claude what's wrong with it. If a move isn't allowed, Claude can explain why |
| **Draw a plan** | Lets you drag pieces to draw a plan as numbered arrows (1, 2, 3), then sends it to Claude. You can skip your opponent's replies |
| **Ask Claude** | Asks Claude to explain the move on the board |

You can also use your arrow keys, or drag along the graph to jump to any point.

When you ask a question from the board, Claude may ask you to allow the message, or put it in your message box for you to send.

## Using Claude Code

The setup adds `/chess` to Claude Code for you and prints a command that starts with `claude mcp add`. Copy and run that command, then start a new session. You get the same analysis and coaching, but the review board may not appear there.

## If something goes wrong

| Problem | What to do |
|---|---|
| `python` is not recognized | Install Python from the link above, then open a new terminal. On Windows, `py install.py` may also work. |
| Stockfish was not found | Do step 1, then run the setup again. If Stockfish is somewhere unusual, set `STOCKFISH_PATH` to its full path first. |
| Claude Desktop was not found | Install Claude Desktop, open it once, then run the setup again. |
| Claude doesn't see chess-coach-claude | Quit Claude Desktop completely and reopen it. Check **Settings → Developer** for errors. |
| It stopped working after you moved the folder | Delete the `.venv` folder inside it, then run the setup again. |
| `/chess` doesn't appear | Do step 5, then start a new chat. |
| User not found | Check the spelling of your chess.com username. |
| It shows an older game | Very new games can take a little while to appear. Variants such as Chess960 and games that ended before move 5 are skipped. |

## Good to know

- Accuracy uses Lichess's formulas, so it won't match the number on chess.com.
- Your username is only used to get your public games from chess.com. Claude sees the analysis, as with anything else in your chat.

## Uninstall

1. In Claude Desktop, go to **Settings → Developer → Edit Config** and remove the `chess-coach-claude` section.
2. Remove the **chess** skill from your Claude settings. For Claude Code, delete the `.claude/skills/chess` folder in your home folder.
3. Delete the chess-coach-claude folder.

---

chess-coach-claude is free to use, change and share under the [MIT License](LICENSE).

The chess pieces are by Colin M.L. Burnett ([license](server/licenses.txt)). They keep their own license.

chess-coach-claude is an independent project. It is not affiliated with or endorsed by chess.com, Stockfish or Anthropic.
