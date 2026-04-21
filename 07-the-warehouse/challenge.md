# Challenge 7: The Warehouse

A robot is navigating a warehouse, pushing boxes into their target positions.
This is a classic Sokoban-style simulation.

## Input format

A grid followed by a blank line and a sequence of movement directions.

```
########
#..O.O.#
##@.O..#
#...O..#
#.#.O..#
#...O..#
#......#
########

<^^>>>vv<v>>v<<
```

Legend:
- `#` — wall
- `O` — box
- `@` — robot
- `.` — empty floor

Movement characters: `^` up, `v` down, `<` left, `>` right.

When the robot moves into a box, it pushes the box in the same direction.
If a chain of boxes ends at a wall, **none** of them move and the robot stays put.
If the chain ends at an empty space, all boxes and the robot slide one step.

## Part 1

Simulate all movements. After the robot finishes, calculate the **GPS sum**:
for each box, GPS = `100 * row + col` (0-indexed from top-left).

**Larger example answer: 10092.**

## Part 2

The warehouse is scaled up. Replace every tile:
- `#` → `##`
- `O` → `[]`
- `.` → `..`
- `@` → `@.`

Boxes are now 2 tiles wide (`[` on the left, `]` on the right).
Horizontal pushes work the same as before.
Vertical pushes can fan out — a box can push two boxes above/below it.

Recalculate the GPS sum using the `[` tile of each wide box.

**Larger example answer: 9021.**

## Notes

- For Part 2 vertical pushes, use BFS to find the full set of boxes that must move;
  if any of them is blocked by a wall, cancel the entire move.
- GPS is always measured from the outer edge of the full (scaled) grid.
