"""Set up chess-coach-claude: install packages, find Stockfish, connect Claude and add /chess.

Run it with:  python install.py
It is safe to run again, for example after moving this folder.
"""

import json
import os
import shutil
import subprocess
import sys
import venv
import zipfile
from pathlib import Path

PROJECT = Path(__file__).resolve().parent
NAME = "chess-coach-claude"
SERVER = PROJECT / "server" / "main.py"
SKILL = PROJECT / "skills" / "chess" / "SKILL.md"
SKILL_ZIP = PROJECT / "chess-skill.zip"
VENV = PROJECT / ".venv"
WINDOWS = sys.platform == "win32"
MAC = sys.platform == "darwin"
VENV_PYTHON = VENV / ("Scripts/python.exe" if WINDOWS else "bin/python")


def stop(message: str) -> None:
    sys.exit(f"\nSetup stopped: {message}")


def find_stockfish() -> Path | None:
    places = [os.environ.get("STOCKFISH_PATH"), shutil.which("stockfish")]
    if WINDOWS:
        # winget does not always create a "stockfish" command, so look in its folder.
        packages = Path(os.environ["LOCALAPPDATA"], "Microsoft", "WinGet", "Packages")
        places += sorted(packages.glob("Stockfish.Stockfish_*/**/stockfish*.exe"))
    else:
        places += [
            "/opt/homebrew/bin/stockfish",
            "/usr/local/bin/stockfish",
            "/usr/games/stockfish",
        ]
    for place in places:
        if place and Path(place).is_file():
            return Path(place).resolve()
    return None


def install_packages() -> None:
    if not VENV_PYTHON.exists():
        venv.create(VENV, with_pip=True)
    command = [VENV_PYTHON, "-m", "pip", "install", "--quiet", "--disable-pip-version-check"]
    result = subprocess.run([*command, "-r", PROJECT / "requirements.txt"])
    if result.returncode != 0:
        stop("the Python packages could not be installed. See the error above.")


def claude_folder() -> Path:
    if WINDOWS:
        # The Microsoft Store version of Claude keeps its settings in its own folder.
        packages = Path(os.environ["LOCALAPPDATA"], "Packages")
        for folder in packages.glob("Claude_*/LocalCache/Roaming/Claude"):
            return folder
        return Path(os.environ["APPDATA"], "Claude")
    if MAC:
        return Path.home() / "Library" / "Application Support" / "Claude"
    return Path.home() / ".config" / "Claude"


def connect_claude(stockfish: Path) -> bool:
    """Add the server to Claude Desktop's settings and keep everything else."""
    folder = claude_folder()
    if not folder.is_dir():
        return False

    config_file = folder / "claude_desktop_config.json"
    config = {}
    if config_file.exists():
        text = config_file.read_text(encoding="utf-8-sig")
        try:
            config = json.loads(text) if text.strip() else {}
            servers = config.setdefault("mcpServers", {})
            servers.update({})
        except (json.JSONDecodeError, AttributeError):
            stop(f"Claude's settings file is not valid, so it was not changed:\n{config_file}")
        backup = config_file.with_suffix(".backup.json")
        if not backup.exists():  # keep the original when this is run again
            shutil.copy2(config_file, backup)

    servers = config.setdefault("mcpServers", {})
    old = servers.get("chess-coach")  # the name before version 0.2
    if isinstance(old, dict) and str(SERVER) in old.get("args", []):
        del servers["chess-coach"]
    servers[NAME] = {
        "command": str(VENV_PYTHON),
        "args": [str(SERVER)],
        "env": {"STOCKFISH_PATH": str(stockfish)},
    }
    config_file.write_text(json.dumps(config, indent=2), encoding="utf-8")
    return True


def add_chess_command() -> bool:
    """Pack the /chess skill for Claude Desktop and copy it to Claude Code if that is installed."""
    with zipfile.ZipFile(SKILL_ZIP, "w") as archive:
        archive.write(SKILL, "chess/SKILL.md")

    claude_code = Path.home() / ".claude"
    target = claude_code / "skills" / "chess" / "SKILL.md"
    if not claude_code.is_dir():
        return False
    if target.exists() and "analyze_game" not in target.read_text(encoding="utf-8"):
        print("     You already have a different /chess skill in Claude Code, so it was left alone.")
        return False
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(SKILL, target)
    return True


def main() -> None:
    if sys.version_info < (3, 11):
        stop("Chess Claude Plugin needs Python 3.11 or newer. Get it from https://www.python.org/downloads/")

    print("1/4  Looking for Stockfish...")
    stockfish = find_stockfish()
    if not stockfish:
        if WINDOWS:
            how = "winget install Stockfish.Stockfish"
        elif MAC:
            how = "brew install stockfish"
        else:
            how = "sudo apt install stockfish"
        stop(f"Stockfish was not found. Install it, then run this again:\n\n    {how}\n")
    print(f"     Found {stockfish}")

    print("2/4  Installing Python packages (this can take a minute)...")
    install_packages()

    print("3/4  Connecting to Claude Desktop...")
    if connect_claude(stockfish):
        print("     Done.")
    else:
        print("     Claude Desktop was not found. Install it, open it once, then run this again.")

    print("4/4  Adding the /chess command...")
    if add_chess_command():
        print("     Added to Claude Code.")
    print("     For Claude Desktop, upload this file as a skill (the README shows how):")
    print(f"     {SKILL_ZIP}")

    print("\nNow quit Claude Desktop completely, open it again, and type:\n")
    print("     /chess YOUR_USERNAME")

    print("\nUsing Claude Code? Run this command to connect it there:\n")
    print(
        f'claude mcp add {NAME} -s user -e STOCKFISH_PATH="{stockfish}"'
        f' -- "{VENV_PYTHON}" "{SERVER}"'
    )


if __name__ == "__main__":
    main()
