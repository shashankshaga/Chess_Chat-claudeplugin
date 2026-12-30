import base64
import json
import uuid
from datetime import datetime, timezone
from typing import Any
from urllib.parse import quote
from board import BOARD_URI, apps

import chess.engine
from analysis import analyze_pgn, check_line, find_stockfish

import requests
from mcp.server.mcpserver import MCPServer
from mcp.server.mcpserver.exceptions import ToolError
from mcp.types import CallToolResult, ImageContent, TextContent, ToolAnnotations

API = "https://api.chess.com/pub/player"
HEADERS = {"User-Agent": "chess-coach-claude/0.2"}
mcp = MCPServer("chess-coach-claude", extensions=[apps])
COACH_FIELDS = ["move", "color", "tag", "eval_before", "eval_after", "best_move", "best_line", "reply_line"]
BOARD_FIELDS = COACH_FIELDS + ["fen", "from", "to", "best_from", "best_to", "loss", "white_win"]
drawings = {}  # pictures from the board, kept only while the server runs


def fetch_json(url: str) -> dict:

    try:
        response = requests.get(url, headers=HEADERS, timeout=15)
    except requests.RequestException as e:
        raise ToolError(f"Could not reach chess.com: {e}")
    if response.status_code == 404:

        raise ToolError("chess.com user not found. Check spelling")
    if response.status_code == 429:
        raise ToolError("Too many requests to chess.com")
    if not response.ok:
        raise ToolError("Error fetching data")
    return response.json()

@mcp.tool(
        title = "Get latest chess game",
        annotations=ToolAnnotations(readOnlyHint=True),
)

def get_latest_game(username: str) -> dict:
    """Get a chess.com player's most recent finished game of 5+ moves."""
    return summarize(fetch_latest_game(username), username
                     
)

def fetch_latest_game(username : str) -> dict:

    username = username.strip().lower()

    if not username:

        raise ToolError("Username is empty")

    months = fetch_json(f"{API}/{quote(username)}/games/archives")["archives"]

    for month_url in reversed(months):
        games = fetch_json(month_url)["games"]

        for game in reversed(games):
            if game["rules"] == "chess" and " 5. " in game.get("pgn", ""):
                return game
    raise ToolError("No games found")

def require_stockfish() -> str:
    engine = find_stockfish()
    if not engine:
        raise ToolError("Stockfish not found. Install it, then restart Claude.")
    return engine

def summarize(game: dict, username: str) -> dict:
    is_white = game["white"]["username"].lower() == username.strip().lower()
    me, opponent = (
        (game["white"], game["black"]) if is_white else (game["black"], game["white"])
    )
    played = datetime.fromtimestamp(game["end_time"], tz=timezone.utc)
    return {
        "game_id": game["url"].split("/")[-1],
        "url": game["url"],
        "played_utc": played.strftime("%Y-%m-%d %H:%M"),
        "my_color": "white" if is_white else "black",
        "my_rating": me["rating"],
        "my_result": me["result"],
        "opponent": opponent["username"],
        "opponent_rating": opponent["rating"],
        "opponent_result": opponent["result"],
        "time_class": game["time_class"],
    }

@mcp.tool(
    title="Analyze game",
    annotations=ToolAnnotations(readOnlyHint=True),
    meta={"ui": {"resourceUri": BOARD_URI}},
)
def analyze_game(username: str) -> CallToolResult:

    """Analyze a chess.com player's latest game with Stockfish and open the review board.

    Evals are in pawns from White's side: +1.50 is good for White, -1.50 is
    good for Black, and #+3 or #-3 means White or Black can force mate.
    best_line is what should have been played. reply_line is the strongest
    continuation after the move that was played.
    Only judge moves using this data.

    Reply very briefly, under 70 words and with no paragraphs: a bold result line,
    one sentence on what happened, then one or two short bullets under each heading.
    After a loss or draw, use "Weaknesses" and "What got exploited". After a win,
    use "Strengths" and "Weaknesses". Add one motivating line, then invite a
    question with one example about a real move from the game. Leave out evals.
    """

    engine = require_stockfish()

    game = fetch_latest_game(username)
    if not game.get("pgn"):
        raise ToolError("No PGN found")

    try:
        result = analyze_pgn(game["pgn"], engine)
    except Exception as e:
        raise ToolError(f"Analysis failed: {e}")
    
    report = {
        "game": summarize(game, username),
        "opening": result["opening"],
        "white_accuracy": result["white_accuracy"],
        "black_accuracy": result["black_accuracy"],
        "key_moments": [
            {key: m[key] for key in COACH_FIELDS} for m in result["moves"] if m["tag"]
        ],
    }
    board_facts = {key: value for key, value in report.items() if key != "key_moments"}
    board_moves = [{key: m[key] for key in BOARD_FIELDS} for m in result["moves"]]

    return CallToolResult(
        content=[TextContent(type="text", text=json.dumps(report))],
        structured_content={**board_facts, "moves": board_moves},
    )


@mcp.tool(
    title="Check a line",
    annotations=ToolAnnotations(readOnlyHint=True),
)
def check_moves(fen: str, moves: list[str]) -> dict[str, Any]:
    """Check the player's own idea with Stockfish: up to 10 moves from any position.

    fen is the starting position. moves are start and end squares, like "e2e4".
    Returns the same facts per move as analyze_game. If a move is not allowed,
    "illegal" says which one and why.
    """
    if not 1 <= len(moves) <= 10:
        raise ToolError("Send between 1 and 10 moves.")
    engine = require_stockfish()
    try:
        result = check_line(fen, moves, engine)
    except ValueError as e:
        raise ToolError(f"Could not read the position or moves: {e}")
    except (chess.engine.EngineError, OSError) as e:
        raise ToolError(f"Analysis failed: {e}")
    return {
        "moves": [{key: m[key] for key in COACH_FIELDS} for m in result["moves"]],
        "illegal": result["illegal"],
    }


@mcp.tool(
    title="Save a board drawing",
    annotations=ToolAnnotations(readOnlyHint=True),
    meta={"ui": {"visibility": ["app"]}},  # only the board page calls this
)
def save_drawing(png_base64: str) -> str:
    """Keep a picture of the board in memory so Claude can look at it."""
    try:
        png = base64.b64decode(png_base64, validate=True)
    except ValueError:
        raise ToolError("The picture could not be read.")
    if not png.startswith(b"\x89PNG") or len(png) > 2_000_000:
        raise ToolError("The picture must be a PNG under 2 MB.")
    drawing_id = uuid.uuid4().hex[:8]
    drawings[drawing_id] = png_base64
    while len(drawings) > 10:
        drawings.pop(next(iter(drawings)))
    return drawing_id


@mcp.tool(
    title="Look at a board drawing",
    annotations=ToolAnnotations(readOnlyHint=True),
)
def get_drawing(drawing_id: str) -> CallToolResult:
    """See the arrows and marks the player drew on the review board."""
    if drawing_id not in drawings:
        raise ToolError("That drawing is gone. Use the squares listed in the message instead.")
    picture = ImageContent(type="image", data=drawings[drawing_id], mime_type="image/png")
    return CallToolResult(content=[picture])


@mcp.prompt(name="chess", title="Review my latest game")
def review_latest(username: str) -> str:
    """Get my latest chess.com game, analyze it and open the review."""
    return (
        f"Use analyze_game for the chess.com user {username}. Then give me a very short "
        "summary in the format the tool describes."
    )


if __name__ == "__main__":
    mcp.run()