// The replies for the four key moments. The number is the move's place in MOVES, counted from 1.
const WIN = "28... Bb4+. After 29. Ke2 Rd2+ 30. Kf3, your bishop takes the rook on a6.";
export const MOMENTS = {
  26: {
    opening: "This is where the game turned. Your pawn on c7 was guarding d6, and pushing it let White's knight take there. Stockfish goes from +0.50 to +4.24.",
    questions: [
      ["What should I have played?", "13... g5. It leaves the c7 pawn at home, so d6 stays guarded. Stockfish had it at +0.50, a small edge for White."],
      ["How do I spot this next time?", "Before you push a pawn, check what it's protecting. Pawns can't move back, so that square loses its guard for good."],
    ],
  },
  55: {
    opening: "Your opponent just gave you a way back. They could have taken your rook with 28. Bxd3. After 28. Ra6, Stockfish goes from +9.24 to -4.76, so now you're winning.",
    questions: [
      ["What's my best reply?", WIN],
      ["Why not take the rook on a6 right away?", "White's bishop on f1 would take your rook on d3. Giving check first lets you move that rook to safety, and then you can take on a6."],
    ],
  },
  56: {
    opening: "You had a win here. 28... Rb3 saved your rook, but it let White's rook escape from a6. Stockfish goes from -4.76 to +4.78.",
    questions: [
      ["What should I have played?", WIN],
      ["How do I spot this next time?", "When one of your pieces is attacked, look for checks before you move it. Here, two checks in a row save your rook and win White's."],
    ],
  },
  64: {
    opening: "This check helped White. After 33. Kc2, the king comes forward and attacks your rook. Stockfish goes from +1.26 to +4.61.",
    questions: [
      ["What should I have played?", "32... Kd7. Your king attacks the rook on e6, so White has to deal with that first."],
      ["How do I spot this next time?", "Before you give a check, look at where the king will go. If that square is better for it, the check is helping your opponent."],
    ],
  },
};
