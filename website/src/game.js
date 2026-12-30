// The sample game, analyzed with server/analysis.py. Each row is: move, position, from, to, tag,
// best move, best from, best to, score after, and White's winning chance after the move.
const ROWS = [
  ["1. e4","rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR","e2","e4","","e4","e2","e4","+0.35",53],
  ["1... b6","rnbqkbnr/p1pppppp/1p6/8/4P3/8/PPPP1PPP/RNBQKBNR","b7","b6","","c5","c7","c5","+0.94",59],
  ["2. Nf3","rnbqkbnr/p1pppppp/1p6/8/4P3/5N2/PPPP1PPP/RNBQKB1R","g1","f3","","d4","d2","d4","+0.64",56],
  ["2... Bb7","rn1qkbnr/pbpppppp/1p6/8/4P3/5N2/PPPP1PPP/RNBQKB1R","c8","b7","","Bb7","c8","b7","+0.60",56],
  ["3. Ng5","rn1qkbnr/pbpppppp/1p6/6N1/4P3/8/PPPP1PPP/RNBQKB1R","f3","g5","mistake","Nc3","b1","c3","-1.47",37],
  ["3... e6","rn1qkbnr/pbpp1ppp/1p2p3/6N1/4P3/8/PPPP1PPP/RNBQKB1R","e7","e6","","h6","h7","h6","-0.57",45],
  ["4. Qh5","rn1qkbnr/pbpp1ppp/1p2p3/6NQ/4P3/8/PPPP1PPP/RNB1KB1R","d1","h5","mistake","d3","d2","d3","-2.74",27],
  ["4... g6","rn1qkbnr/pbpp1p1p/1p2p1p1/6NQ/4P3/8/PPPP1PPP/RNB1KB1R","g7","g6","","g6","g7","g6","-2.89",26],
  ["5. Qh4","rn1qkbnr/pbpp1p1p/1p2p1p1/6N1/4P2Q/8/PPPP1PPP/RNB1KB1R","h5","h4","","Qg4","h5","g4","-3.28",23],
  ["5... Bg7","rn1qk1nr/pbpp1pbp/1p2p1p1/6N1/4P2Q/8/PPPP1PPP/RNB1KB1R","f8","g7","mistake","h6","h7","h6","-1.21",39],
  ["6. d3","rn1qk1nr/pbpp1pbp/1p2p1p1/6N1/4P2Q/3P4/PPP2PPP/RNB1KB1R","d2","d3","","Qf4","h4","f4","-1.63",35],
  ["6... h6","rn1qk1nr/pbpp1pb1/1p2p1pp/6N1/4P2Q/3P4/PPP2PPP/RNB1KB1R","h7","h6","","d5","d7","d5","-1.48",37],
  ["7. Nf3","rn1qk1nr/pbpp1pb1/1p2p1pp/8/4P2Q/3P1N2/PPP2PPP/RNB1KB1R","g5","f3","best","Nf3","g5","f3","-1.47",37],
  ["7... Qxh4","rn2k1nr/pbpp1pb1/1p2p1pp/8/4P2q/3P1N2/PPP2PPP/RNB1KB1R","d8","h4","","g5","g6","g5","-1.12",40],
  ["8. Nxh4","rn2k1nr/pbpp1pb1/1p2p1pp/8/4P2N/3P4/PPP2PPP/RNB1KB1R","f3","h4","best","Nxh4","f3","h4","-1.07",40],
  ["8... Nf6","rn2k2r/pbpp1pb1/1p2pnpp/8/4P2N/3P4/PPP2PPP/RNB1KB1R","g8","f6","","Nc6","b8","c6","-0.60",44],
  ["9. Nf3","rn2k2r/pbpp1pb1/1p2pnpp/8/4P3/3P1N2/PPP2PPP/RNB1KB1R","h4","f3","","c3","c2","c3","-0.69",44],
  ["9... d6","rn2k2r/pbp2pb1/1p1ppnpp/8/4P3/3P1N2/PPP2PPP/RNB1KB1R","d7","d6","","c5","c7","c5","-0.47",46],
  ["10. Nc3","rn2k2r/pbp2pb1/1p1ppnpp/8/4P3/2NP1N2/PPP2PPP/R1B1KB1R","b1","c3","","c3","c2","c3","-0.61",44],
  ["10... Nbd7","r3k2r/pbpn1pb1/1p1ppnpp/8/4P3/2NP1N2/PPP2PPP/R1B1KB1R","b8","d7","","O-O","e8","g8","-0.46",46],
  ["11. Nb5","r3k2r/pbpn1pb1/1p1ppnpp/1N6/4P3/3P1N2/PPP2PPP/R1B1KB1R","c3","b5","","Be2","f1","e2","-0.62",44],
  ["11... O-O-O","2kr3r/pbpn1pb1/1p1ppnpp/1N6/4P3/3P1N2/PPP2PPP/R1B1KB1R","e8","c8","mistake","Kd8","e8","d8","+0.50",55],
  ["12. Nxa7+","2kr3r/Nbpn1pb1/1p1ppnpp/8/4P3/3P1N2/PPP2PPP/R1B1KB1R","b5","a7","","Nxa7+","b5","a7","+0.43",54],
  ["12... Kb8","1k1r3r/Nbpn1pb1/1p1ppnpp/8/4P3/3P1N2/PPP2PPP/R1B1KB1R","c8","b8","","Kb8","c8","b8","+0.50",55],
  ["13. Nb5","1k1r3r/1bpn1pb1/1p1ppnpp/1N6/4P3/3P1N2/PPP2PPP/R1B1KB1R","a7","b5","","Nb5","a7","b5","+0.50",55],
  ["13... c5","1k1r3r/1b1n1pb1/1p1ppnpp/1Np5/4P3/3P1N2/PPP2PPP/R1B1KB1R","c7","c5","blunder","g5","g6","g5","+4.24",83],
  ["14. a4","1k1r3r/1b1n1pb1/1p1ppnpp/1Np5/P3P3/3P1N2/1PP2PPP/R1B1KB1R","a2","a4","blunder","Nxd6","b5","d6","+1.33",62],
  ["14... Ne5","1k1r3r/1b3pb1/1p1ppnpp/1Np1n3/P3P3/3P1N2/1PP2PPP/R1B1KB1R","d7","e5","","Ne8","f6","e8","+2.55",72],
  ["15. Nxe5","1k1r3r/1b3pb1/1p1ppnpp/1Np1N3/P3P3/3P4/1PP2PPP/R1B1KB1R","f3","e5","","Nxe5","f3","e5","+2.50",72],
  ["15... dxe5","1k1r3r/1b3pb1/1p2pnpp/1Np1p3/P3P3/3P4/1PP2PPP/R1B1KB1R","d6","e5","best","dxe5","d6","e5","+2.63",72],
  ["16. a5","1k1r3r/1b3pb1/1p2pnpp/PNp1p3/4P3/3P4/1PP2PPP/R1B1KB1R","a4","a5","","Na3","b5","a3","+1.81",66],
  ["16... bxa5","1k1r3r/1b3pb1/4pnpp/pNp1p3/4P3/3P4/1PP2PPP/R1B1KB1R","b6","a5","mistake","Ba6","b7","a6","+3.69",80],
  ["17. Rxa5","1k1r3r/1b3pb1/4pnpp/RNp1p3/4P3/3P4/1PP2PPP/2B1KB1R","a1","a5","","Rxa5","a1","a5","+3.71",80],
  ["17... Nd7","1k1r3r/1b1n1pb1/4p1pp/RNp1p3/4P3/3P4/1PP2PPP/2B1KB1R","f6","d7","","Bc6","b7","c6","+4.02",81],
  ["18. Nd6","1k1r3r/1b1n1pb1/3Np1pp/R1p1p3/4P3/3P4/1PP2PPP/2B1KB1R","b5","d6","","Nd6","b5","d6","+4.43",84],
  ["18... Nb6","1k1r3r/1b3pb1/1n1Np1pp/R1p1p3/4P3/3P4/1PP2PPP/2B1KB1R","d7","b6","mistake","Rdf8","d8","f8","+7.40",94],
  ["19. Nxf7","1k1r3r/1b3Nb1/1n2p1pp/R1p1p3/4P3/3P4/1PP2PPP/2B1KB1R","d6","f7","","Nxf7","d6","f7","+7.31",94],
  ["19... Rhf8","1k1r1r2/1b3Nb1/1n2p1pp/R1p1p3/4P3/3P4/1PP2PPP/2B1KB1R","h8","f8","","Nd7","b6","d7","+7.68",94],
  ["20. Nxd8","1k1N1r2/1b4b1/1n2p1pp/R1p1p3/4P3/3P4/1PP2PPP/2B1KB1R","f7","d8","","Nxd8","f7","d8","+7.67",94],
  ["20... Rxd8","1k1r4/1b4b1/1n2p1pp/R1p1p3/4P3/3P4/1PP2PPP/2B1KB1R","f8","d8","","Rxd8","f8","d8","+7.69",94],
  ["21. h4","1k1r4/1b4b1/1n2p1pp/R1p1p3/4P2P/3P4/1PP2PP1/2B1KB1R","h2","h4","","Rxc5","a5","c5","+7.39",94],
  ["21... Kc7","3r4/1bk3b1/1n2p1pp/R1p1p3/4P2P/3P4/1PP2PP1/2B1KB1R","b8","c7","","Bc6","b7","c6","+7.79",95],
  ["22. Rxc5+","3r4/1bk3b1/1n2p1pp/2R1p3/4P2P/3P4/1PP2PP1/2B1KB1R","a5","c5","","h5","h4","h5","+7.88",95],
  ["22... Kb8","1k1r4/1b4b1/1n2p1pp/2R1p3/4P2P/3P4/1PP2PP1/2B1KB1R","c7","b8","","Kd7","c7","d7","+8.09",95],
  ["23. Be3","1k1r4/1b4b1/1n2p1pp/2R1p3/4P2P/3PB3/1PP2PP1/4KB1R","c1","e3","","Bd2","c1","d2","+8.12",95],
  ["23... Nd7","1k1r4/1b1n2b1/4p1pp/2R1p3/4P2P/3PB3/1PP2PP1/4KB1R","b6","d7","","Nd7","b6","d7","+8.21",95],
  ["24. Rb5","1k1r4/1b1n2b1/4p1pp/1R2p3/4P2P/3PB3/1PP2PP1/4KB1R","c5","b5","","Ra5","c5","a5","+8.06",95],
  ["24... Bf8","1k1r1b2/1b1n4/4p1pp/1R2p3/4P2P/3PB3/1PP2PP1/4KB1R","g7","f8","","Bf8","g7","f8","+8.21",95],
  ["25. c4","1k1r1b2/1b1n4/4p1pp/1R2p3/2P1P2P/3PB3/1P3PP1/4KB1R","c2","c4","","c3","c2","c3","+7.30",94],
  ["25... Kc8","2kr1b2/1b1n4/4p1pp/1R2p3/2P1P2P/3PB3/1P3PP1/4KB1R","b8","c8","","Kc7","b8","c7","+7.37",94],
  ["26. Bb6","2kr1b2/1b1n4/1B2p1pp/1R2p3/2P1P2P/3P4/1P3PP1/4KB1R","e3","b6","","Be2","f1","e2","+5.72",89],
  ["26... Nxb6","2kr1b2/1b6/1n2p1pp/1R2p3/2P1P2P/3P4/1P3PP1/4KB1R","d7","b6","","Nxb6","d7","b6","+5.98",90],
  ["27. Rxb6","2kr1b2/1b6/1R2p1pp/4p3/2P1P2P/3P4/1P3PP1/4KB1R","b5","b6","best","Rxb6","b5","b6","+6.09",90],
  ["27... Rxd3","2k2b2/1b6/1R2p1pp/4p3/2P1P2P/3r4/1P3PP1/4KB1R","d8","d3","","Kc7","c8","c7","+9.24",97],
  ["28. Ra6","2k2b2/1b6/R3p1pp/4p3/2P1P2P/3r4/1P3PP1/4KB1R","b6","a6","blunder","Bxd3","f1","d3","-4.76",15],
  ["28... Rb3","2k2b2/1b6/R3p1pp/4p3/2P1P2P/1r6/1P3PP1/4KB1R","d3","b3","blunder","Bb4+","f8","b4","+4.78",85],
  ["29. Rxe6","2k2b2/1b6/4R1pp/4p3/2P1P2P/1r6/1P3PP1/4KB1R","a6","e6","","Ra2","a6","a2","+3.29",77],
  ["29... Rxb2","2k2b2/1b6/4R1pp/4p3/2P1P2P/8/1r3PP1/4KB1R","b3","b2","mistake","Bb4+","f8","b4","+6.39",91],
  ["30. Rxe5","2k2b2/1b6/6pp/4R3/2P1P2P/8/1r3PP1/4KB1R","e6","e5","blunder","Re8+","e6","e8","+1.78",66],
  ["30... Bd6","2k5/1b6/3b2pp/4R3/2P1P2P/8/1r3PP1/4KB1R","f8","d6","mistake","Bb4+","f8","b4","+4.57",84],
  ["31. Re6","2k5/1b6/3bR1pp/8/2P1P2P/8/1r3PP1/4KB1R","e5","e6","mistake","Rb5","e5","b5","+1.99",68],
  ["31... Bb4+","2k5/1b6/4R1pp/8/1bP1P2P/8/1r3PP1/4KB1R","d6","b4","","Bb4+","d6","b4","+1.37",62],
  ["32. Kd1","2k5/1b6/4R1pp/8/1bP1P2P/8/1r3PP1/3K1B1R","e1","d1","","Kd1","e1","d1","+1.26",61],
  ["32... Rb1+","2k5/1b6/4R1pp/8/1bP1P2P/8/5PP1/1r1K1B1R","b2","b1","blunder","Kd7","c8","d7","+4.61",85],
  ["33. Kc2","2k5/1b6/4R1pp/8/1bP1P2P/8/2K2PP1/1r3B1R","d1","c2","","Kc2","d1","c2","+4.78",85],
  ["33... Bxe4+","2k5/8/4R1pp/8/1bP1b2P/8/2K2PP1/1r3B1R","b7","e4","","Ra1","b1","a1","+7.82",95],
  ["34. Rxe4","2k5/8/6pp/8/1bP1R2P/8/2K2PP1/1r3B1R","e6","e4","best","Rxe4","e6","e4","+7.61",94],
  ["34... Ra1","2k5/8/6pp/8/1bP1R2P/8/2K2PP1/r4B1R","b1","a1","","Ra1","b1","a1","+7.66",94],
  ["35. Re6","2k5/8/4R1pp/8/1bP4P/8/2K2PP1/r4B1R","e4","e6","","Kb2","c2","b2","+7.28",94],
  ["35... Ra2+","2k5/8/4R1pp/8/1bP4P/8/r1K2PP1/5B1R","a1","a2","","Kc7","c8","c7","+8.65",96],
  ["36. Kb3","2k5/8/4R1pp/8/1bP4P/1K6/r4PP1/5B1R","c2","b3","","Kb3","c2","b3","+8.51",96],
  ["36... Kb7","8/1k6/4R1pp/8/1bP4P/1K6/r4PP1/5B1R","c8","b7","","Ra1","a2","a1","+11.72",98],
  ["37. Kxa2","8/1k6/4R1pp/8/1bP4P/8/K4PP1/5B1R","b3","a2","","Kxa2","b3","a2","+11.79",98],
  ["37... Bc3","8/1k6/4R1pp/8/2P4P/2b5/K4PP1/5B1R","b4","c3","","Bc5","b4","c5","+13.36",98],
  ["38. Rxg6","8/1k6/6Rp/8/2P4P/2b5/K4PP1/5B1R","e6","g6","","Bd3","f1","d3","#+8",98],
];

export const MOVES = ROWS.map(([move, position, from, to, tag, best, bestFrom, bestTo, score, chance]) => (
  { move, position, from, to, tag, best, bestFrom, bestTo, score, chance }
));

export const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";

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

export const KEYS = Object.keys(MOMENTS).map(Number);
