export const FAQ = [
  ["Is it really free?", "Yes. Chess Claude MCP and Stockfish are both free, and you don't need an API key. You use them through your own Claude account, so your Claude plan's limits still apply."],
  ["Can I review my chess.com games for free?", "Yes. Give Claude your chess.com username, and Chess Claude MCP reviews your latest public game on your own computer. You don't need a paid chess.com plan."],
  ["How is it different from a chess.com game review?", "The review happens in a chat, so you can ask why a move was bad, test your own idea or draw a plan on the board. It looks at your latest game only. Accuracy uses Lichess's formulas, so it won't match the number on chess.com."],
  ["Is this a chess plugin for Claude?", "Yes, in the everyday sense: Chess Claude MCP adds chess game reviews and a /chess command to Claude. Technically it's a local MCP server with a skill, so you install it with a small setup script instead of from a plugin store."],
  ["What are the MCP server and MCP App?", "MCP is an open standard for connecting Claude to other tools. The MCP server runs on your computer, gets your game and runs Stockfish. The MCP App is the interactive board it opens inside Claude."],
  ["Does Claude decide which moves are bad?", "No. Stockfish scores every move, and Claude is told to judge moves only from those scores. Claude's job is to explain them, and it can still get an explanation wrong."],
  ["Do I need to share my chess.com password?", "No. It only needs your username, which it uses to get your public games."],
  ["Where does my game go?", "The review runs on your own computer. Your game comes from chess.com, and the analysis goes to Claude, like anything else in your chat."],
  ["Does it work on a phone or the Claude website?", "No. It needs Claude Desktop on a Windows, Mac or Linux computer. It also works in Claude Code, but the review board may not appear there."],
  ["Which game does it review?", "Your newest finished standard game that reached move 5. Variants such as Chess960 are skipped, and very new games can take a little while to appear."],
];
