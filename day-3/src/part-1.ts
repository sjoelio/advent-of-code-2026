import input from "./input.txt";

const map = input.split("\n").filter(Boolean);

const mapSize = map.length;

console.assert(
  map.every((row) => row.length === mapSize),
  "Map isn't square",
);

const getPosition = (row: number, col: number) => map[row]?.[col];
const treeOnPosition = (row: number, col: number) => {
  const isTree = getPosition(row, col) === "#";
  // console.log(`${row}, ${col} isn't a tree`);
  return isTree;
};

const checkPositionForSquare = (
  row1: number,
  col1: number,
  row2: number,
  col2: number,
) => {
  if (!treeOnPosition(row1, col1)) {
    console.warn(
      `Startpoint ${row1}, ${col1} (${getPosition(row1, col1)}) isnt a tree`,
    );
    return false;
  }

  if (!treeOnPosition(row2, col2)) {
    console.warn(
      `Startpoint 2 ${row2}, ${col2} (${getPosition(row2, col2)}) isnt a tree`,
    );

    return false;
  }

  const rowDistance = row1 - row2;
  const colDistance = col1 - col2;

  const row3 = row1 + colDistance;
  const col3 = col1 - rowDistance;

  if (!treeOnPosition(row3, col3)) {
    return false;
  }

  const row4 = row2 + colDistance;
  const col4 = col2 - rowDistance;

  if (!treeOnPosition(row4, col4)) {
    return false;
  }

  return true;
};

let squares = 0;
for (let row = 0; row < mapSize; row++) {
  for (let col = 0; col < mapSize; col++) {
    if (!treeOnPosition(row, col)) {
      continue;
    }

    for (let row2 = row; row2 <= mapSize; row2++) {
      // +1 because the second position can't be directly below the first position
      for (let col2 = col + 1; col2 < mapSize; col2++) {
        if (!treeOnPosition(row2, col2)) {
          continue;
        }

        if (checkPositionForSquare(row, col, row2, col2)) {
          console.log(`found square`, { row, col, row2, col2 });
          squares++;
        }
      }
    }
  }
}

console.log(squares);
