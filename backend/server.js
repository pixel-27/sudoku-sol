const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());


function isValid(board, row, col, num) {
  for (let x = 0; x < 9; x++) {
    if (
      board[row][x] === num ||
      board[x][col] === num ||
      board[3 * Math.floor(row / 3) + Math.floor(x / 3)]
           [3 * Math.floor(col / 3) + (x % 3)] === num
    ) {
      return false;
    }
  }
  return true;
}


function solve(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {

      if (board[row][col] === 0) {

        for (let num = 1; num <= 9; num++) {

          if (isValid(board, row, col, num)) {
            board[row][col] = num;

            if (solve(board)) return true;

            board[row][col] = 0;
          }
        }

        return false;
      }
    }
  }
  return true;
}


app.post("/solve", (req, res) => {
  let board = req.body.board;

  solve(board);

  res.json({ solution: board });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});