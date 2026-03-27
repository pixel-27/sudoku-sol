const grid = document.getElementById("grid");

// Create 9x9 grid
for (let i = 0; i < 81; i++) {
  const cell = document.createElement("input");
  cell.type = "number";
  cell.min = "1";
  cell.max = "9";
  grid.appendChild(cell);
}

// Get grid data
function getGridData() {
  const inputs = document.querySelectorAll("#grid input");
  let board = [];

  for (let i = 0; i < 9; i++) {
    let row = [];
    for (let j = 0; j < 9; j++) {
      let val = inputs[i * 9 + j].value;
      row.push(val ? parseInt(val) : 0);
    }
    board.push(row);
  }

  return board;
}

// Set grid data
function setGridData(board) {
  const inputs = document.querySelectorAll("#grid input");

  for (let i = 0; i < 81; i++) {
    inputs[i].value = board[Math.floor(i / 9)][i % 9];
  }
}

// Solve Sudoku (API call)
async function solveSudoku() {
  const board = getGridData();

  try {
    const response = await fetch("http://localhost:3000/solve", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ board })
    });

    const data = await response.json();
    setGridData(data.solution);
  } catch (error) {
    alert("Error connecting to server!");
    console.error(error);
  }
}

// Clear grid
function clearGrid() {
  const inputs = document.querySelectorAll("#grid input");
  inputs.forEach(input => input.value = "");
}