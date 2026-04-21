# Challenge 9: The Sand Machine

A physics simulation models sand falling into a cave. Rocks form solid ledges;
sand falls downward, then diagonally, and comes to rest.

## Input format

A series of rock paths. Each path is a list of `x,y` coordinates separated by ` -> `.
Segments connect consecutive coordinates with a straight horizontal or vertical line.

```
498,4 -> 498,6 -> 496,6
503,4 -> 502,4 -> 502,9 -> 494,9
```

Sand falls from the fixed source at `500,0`.

Each unit of sand:
1. Falls straight down if possible.
2. Otherwise, falls diagonally down-left.
3. Otherwise, falls diagonally down-right.
4. Otherwise, comes to rest.

## Part 1

There is a void below the lowest rock. Sand that falls past the lowest rock's y-coordinate
is lost into the void.

How many units of sand come to rest **before** sand starts falling into the void?

**Example answer: 24.**

## Part 2

There is actually a solid floor at `y = lowest_rock + 2` extending infinitely in both directions.

How many units of sand come to rest before the source at `500,0` is blocked?

**Example answer: 93.**

## Notes

- Represent the cave as a set of occupied coordinates.
- For Part 2, the pile forms a triangle. The floor is at most ~200 units below the source,
  so the x-range can't exceed ±200 from 500. A sufficiently wide grid or a dynamic set works.
- Simulate each grain step by step; with an efficient structure this is fast even for large inputs.
