import { input } from "./input";

const ordered = Object.entries(
  input.reduce(
    (acc, cur) => {
      acc[cur] ??= 0;
      acc[cur] += 1;
      return acc;
    },
    {} as Record<number, number>,
  ),
)
  .toSorted((a, b) => a[1] - b[1])
  .map(([id]) => +id)
  .slice(0, 3)
  .reduce((acc, id) => acc * id, 1);

console.log(ordered);
