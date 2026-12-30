# ♟️ Chess Claude MCP

A free chess plugin for Claude, built as an MCP server. Type `/chess` and see your biggest mistakes from your latest chess.com game.

<img src="docs/board.png" alt="The review board showing a blunder and the better move" width="380">

🌐 **[Website and demo](https://chesschat-claudeplugin-docs.vercel.app/)**

✅ Free &nbsp; ✅ No API key &nbsp; ✅ No chess.com password

## 📋 Before you start

Install these two first:

- 💬 [Claude Desktop](https://claude.com/download) (open it once)
- 🐍 [Python 3.11 or newer](https://www.python.org/downloads/)

You need a Windows, Mac or Linux computer. It doesn't work on phones.

## 🚀 Install

### 1️⃣ Install Stockfish (the chess engine)

Open a terminal (on Windows, search for **PowerShell**) and run one line:

| Computer | Command |
|---|---|
| 🪟 Windows | `winget install Stockfish.Stockfish` |
| 🍎 Mac (needs [Homebrew](https://brew.sh)) | `brew install stockfish` |
| 🐧 Linux (Ubuntu or Debian) | `sudo apt install stockfish` |

### 2️⃣ Download the MCP server

1. ⬇️ **[Download the ZIP](https://github.com/shashankshaga/Chess_Chat-claudeplugin/archive/refs/heads/main.zip)**
2. Extract it (on Windows, right-click it and choose **Extract All**).
3. Move the folder somewhere permanent, such as Documents.

> ⚠️ Don't delete or move this folder later. Claude runs the MCP server from it.

### 3️⃣ Run the setup

1. Open the folder that has `install.py` in it.
2. Open a terminal there (on Windows, right-click an empty space and choose **Open in Terminal**).
3. Run `python install.py` on Windows, or `python3 install.py` on Mac and Linux.

### 4️⃣ Restart Claude Desktop

Quit it completely, then open it again. On Windows, right-click the Claude icon near the clock and choose **Quit**.

### 5️⃣ Add the /chess command

1. In Claude Desktop, open **Customize → Skills**.
2. Choose **Add → Upload skill**.
3. Pick `chess-skill.zip` from the MCP server folder. The setup created it.

## ▶️ Use it

Start a new chat and type this with your chess.com username:

```
/chess YOUR_USERNAME
```

Wait 10 to 30 seconds. If Claude asks for permission, allow it. If the board doesn't open by itself, click its card in the chat.

| Button | What it does |
|---|---|
| ⏭️ **Next key moment** | Jumps to the next big mistake or great move |
| 🟢 **Show best** | Shows the better move as a green arrow |
| ♞ **Try a move** | Play your own idea and ask Claude about it |
| ✏️ **Draw a plan** | Draw your moves as numbered arrows and ask if they work |
| 💬 **Ask Claude** | Explains the move on the board |

**Scores:** `+1.5` means White is ahead, `-1.0` means Black is ahead, and `M3` means checkmate in 3 moves.

## 🛠️ Problems?

| Problem | Fix |
|---|---|
| `python` is not recognized | Install Python, then open a new terminal. On Windows, also try `py install.py`. |
| Stockfish was not found | Do step 1, then run the setup again. |
| Claude Desktop was not found | Install it, open it once, then run the setup again. |
| `/chess` doesn't appear | Do step 5, then start a new chat. |
| Claude doesn't see the MCP server | Do step 4 again. |
| You moved the folder | Delete the `.venv` folder inside it, then run the setup again. |
| It shows an older game | Wait a few minutes. Variants and games that ended before move 5 are skipped. |

<details>
<summary>💻 Using Claude Code</summary>

The setup adds `/chess` for you. Run the `claude mcp add` command it prints at the end, then start a new session. The board may not appear there.

</details>

<details>
<summary>🗑️ Uninstall</summary>

1. In Claude Desktop, open **Settings → Developer → Edit Config** and remove the `chess-coach-claude` section.
2. Remove the **chess** skill from Claude. For Claude Code, delete the `.claude/skills/chess` folder in your home folder.
3. Delete the MCP server folder.

</details>

---

📄 [MIT License](LICENSE). Chess pieces by Colin M.L. Burnett ([license](server/licenses.txt)). Not affiliated with chess.com, Stockfish or Anthropic.
