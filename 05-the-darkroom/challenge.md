# Challenge 5: The Darkroom

A photographer develops images in a darkroom using an unusual process.
They start with an infinite canvas of dark pixels and apply a series of
**fold** operations to reveal the image.

## Input format

Two sections separated by a blank line.

**Section 1** — dot coordinates (one per line):

```
6,10
0,14
9,10
0,3
10,4
4,11
6,0
6,12
4,1
0,13
10,12
3,4
3,0
8,4
1,10
2,14
8,10
9,0
```

**Section 2** — fold instructions:

```
fold along y=7
fold along x=5
```

`fold along y=7` means fold the paper upward along the horizontal line y=7.
`fold along x=5` means fold the paper leftward along the vertical line x=5.

After folding, dots from both halves overlap — a position is marked if **either** half has a dot there.

## Part 1

Apply only the **first fold**. How many dots are visible?

For the example above: **17**.

## Part 2

Apply **all folds**. The remaining dots form a readable pattern.
Print the resulting grid (use `#` for a dot, `.` for empty).

On a real puzzle input the final image is typically a short message in
block-letter capitals; on the small example it is a simple shape.

## Notes

- When folding along `y=K`: any dot at (x, y) where y > K maps to (x, 2K - y).
- When folding along `x=K`: any dot at (x, y) where x > K maps to (2K - x, y).
- The fold line itself is discarded.
- The fold lines are always strictly inside the current paper dimensions.
- A real puzzle ends up roughly 39 wide × 6 tall and spells out a code in block letters.
