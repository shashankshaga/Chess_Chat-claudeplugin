import io
import math
import os
import shutil

import chess
import chess.engine
import chess.pgn

SECONDS_PER_MOVE = 0.15


def find_stockfish() -> str | None:
    return (
        os.environ.get("STOCKFISH_PATH")
        or shutil.which("stockfish")
        or shutil.which("stockfish-windows-x86-64-universal")
    )


def win_percent(score: chess.engine.PovScore, color: chess.Color) -> float:
    centipawns = score.pov(color).score(mate_score=10000)
    centipawns = max(-1000, min(centipawns, 1000))
    return 100 / (1 + math.exp(-0.00368208 * centipawns))


def move_accuracy(loss: float) -> float:
    return max(0, min(100, 103.1668 * math.exp(-0.04354 * loss) - 3.1669))


def average_accuracy(moves: list[dict], color: str) -> float | None:
    scores = [move_accuracy(m["loss"]) for m in moves if m["color"] == color]
    return round(sum(scores) / len(scores), 1) if scores else None


def show_score(score: chess.engine.PovScore) -> str:
    white = score.white()
    if white.is_mate():
        return str(white)
    return f"{white.score() / 100:+.2f}"


def get_tag(loss: float, played_best: bool, gap: float) -> str:
    if loss >= 20:
        return "blunder"
    if loss >= 10:
        return "mistake"
    if played_best and gap >= 20:
        return "best"
    return ""


def analyze_moves(board: chess.Board, played: list[chess.Move], engine_path: str) -> list[dict]:
    """Play the moves one by one and compare each with Stockfish's choice."""
    limit = chess.engine.Limit(time=SECONDS_PER_MOVE)
    moves = []

    with chess.engine.SimpleEngine.popen_uci(engine_path) as engine:
        before = engine.analyse(board, limit, multipv=2)

        for move in played:
            color = board.turn
            best_line = before[0]["pv"]
            best_win = win_percent(before[0]["score"], color)
            gap = 0
            if len(before) > 1:
                gap = best_win - win_percent(before[1]["score"], color)

            dots = "." if color == chess.WHITE else "..."
            entry = {
                "move": f"{board.fullmove_number}{dots} {board.san(move)}",
                "color": "white" if color == chess.WHITE else "black",
                "eval_before": show_score(before[0]["score"]),
                "best_move": board.san(best_line[0]),
                "best_line": board.variation_san(best_line[:6]),
                "best_from": chess.square_name(best_line[0].from_square),
                "best_to": chess.square_name(best_line[0].to_square),
            }

            board.push(move)
            after = engine.analyse(board, limit, multipv=2)
            loss = max(0, best_win - win_percent(after[0]["score"], color))

            entry["eval_after"] = show_score(after[0]["score"])
            entry["reply_line"] = board.variation_san(after[0].get("pv", [])[:6])
            entry["loss"] = round(loss, 1)
            entry["tag"] = get_tag(loss, move == best_line[0], gap)
            entry["fen"] = board.fen()
            entry["from"] = chess.square_name(move.from_square)
            entry["to"] = chess.square_name(move.to_square)
            entry["white_win"] = round(win_percent(after[0]["score"], chess.WHITE))
            moves.append(entry)
            before = after

    return moves


def analyze_pgn(pgn: str, engine_path: str) -> dict:
    game = chess.pgn.read_game(io.StringIO(pgn))
    moves = analyze_moves(game.board(), list(game.mainline_moves()), engine_path)
    return {
        "opening": game.headers.get("ECOUrl", "Unknown").split("/")[-1].replace("-", " "),
        "white_accuracy": average_accuracy(moves, "white"),
        "black_accuracy": average_accuracy(moves, "black"),
        "moves": moves,
    }


def why_illegal(board: chess.Board, move: chess.Move) -> str:
    """Say in plain words why a move is not allowed."""
    piece = board.piece_at(move.from_square)
    start = chess.square_name(move.from_square)
    if piece is None:
        return f"There is no piece on {start}."
    if piece.color != board.turn:
        return f"It is {'White' if board.turn else 'Black'}'s turn."
    if board.is_pseudo_legal(move):
        if board.is_check():
            return "The king is in check, and this move does not stop it."
        return "This move would leave its own king in check."
    if piece.piece_type == chess.KING and abs(move.to_square - move.from_square) == 2:
        return "Castling is not allowed here."
    return f"The {chess.piece_name(piece.piece_type)} on {start} cannot move to that square."


def check_line(fen: str, line: list[str], engine_path: str) -> dict:
    """Analyze moves like "e2e4" from a position. Stops at the first illegal move."""
    board = chess.Board(fen)
    if not board.is_valid():
        raise ValueError("that position is not possible")

    test = board.copy()
    played = []
    illegal = None
    for text in line:
        move = chess.Move.from_uci(text)
        if chess.Move(move.from_square, move.to_square, chess.QUEEN) in test.legal_moves:
            move.promotion = move.promotion or chess.QUEEN
        if move not in test.legal_moves:
            illegal = {"move": text, "reason": why_illegal(test, move)}
            break
        played.append(move)
        test.push(move)

    return {"moves": analyze_moves(board, played, engine_path) if played else [], "illegal": illegal}
