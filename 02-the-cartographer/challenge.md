# Challenge 2: The Cartographer

An explorer has surveyed a region and noted the elevation of each point on a grid.
You are their assistant, tasked with analysing the terrain.

## Input format

A 2D grid of single digits (0–9), where each digit is the elevation at that point.

**Example:**
```
2199943210
3987894921
9856789892
8767896789
9899965678
```

## Part 1

Find all **low points** — positions whose elevation is strictly lower than all of its
orthogonal neighbours (up, down, left, right; diagonals don't count).

The **risk level** of a low point is its elevation plus 1.

For the example above, the low points are at elevations `1`, `0`, `5`, and `5`.
Their risk levels are `2`, `1`, `6`, `6`. Sum = **15**.

**Your answer is the sum of risk levels of all low points.**

## Part 2

A **basin** is all the points that flow down towards a single low point.
Points with elevation `9` never count as part of any basin; every other point
belongs to exactly one basin.

Find the **three largest basins** and multiply their sizes together.

In the example the three largest basins have sizes `3`, `9`, and `14`.
Product = **1134**.

**Your answer is the product of the sizes of the three largest basins.**

## Notes

- A flood-fill (BFS/DFS) from each low point, stopping at 9s, gives you each basin.
- The grid can be up to 100×100 for a real input.
