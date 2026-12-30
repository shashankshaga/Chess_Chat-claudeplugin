from pathlib import Path

from mcp.server.apps import APP_MIME_TYPE, Apps
from mcp.server.mcpserver.resources import TextResource

BOARD_URI = "ui://chess-coach-claude/board.html"
BOARD_HTML = Path(__file__).with_name("board.html").read_text(encoding="utf-8")

apps = Apps()
apps.add_resource(
    TextResource(
        uri=BOARD_URI,
        name="board",
        title="Game review",
        mime_type=APP_MIME_TYPE,
        text=BOARD_HTML,
        # Asks Claude to open the page in the side panel instead of in the chat.
        meta={"ui": {"preferredDisplayMode": "fullscreen"}},
    )
)
