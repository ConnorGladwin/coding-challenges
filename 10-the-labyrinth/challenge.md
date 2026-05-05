# Challenge 10: The Labyrinth

A researcher is mapping a vast labyrinth. They move through it following a set of
instructions, marking their trail. The labyrinth has two unusual rules: certain
junctions have **traps** (one-way passages that can be traversed but not re-entered),
and some paths lead through **portals** that teleport the traveller to a distant location.

## Input format

A grid where:
- `#` — wall
- `.` — open passage
- `S` — start
- `E` — end
- Uppercase letter pairs on the outer and inner edges of the maze mark **portals**
  (each letter pair appears exactly twice; the two positions are linked)

```
         A           
         A           
  #######.#########  
  #######.........#  
  #######.#######.#  
  #######.#######.#  
  #######.#######.#  
  #####  B    ###.#  
BC...##  C    ###.#  
  ##.##       ###.#  
  ##...DE  FG...#.#  
  #####    FG  #.#  
  #######.#######.#  
  #######.#######.#  
  #######.#######.#  
  #######...#######  
  #######.#########  
           Z         
           Z         
```

Portal labels are two letters adjacent to the passage tile they connect.
`AA` is the start, `ZZ` is the end.

## Part 1

Find the **shortest path** from `AA` to `ZZ`, where stepping into a portal tile
instantly moves you to the other portal tile of the same label.

**Example answer: 23.**

## Part 2

The labyrinth has **recursive depth**. Portals on the **inner edge** go one level
deeper (increasing depth by 1). Portals on the **outer edge** go one level shallower
(decreasing depth by 1). Outer portals are walls at depth 0 (except `AA` and `ZZ`,
which are only usable at depth 0).

Find the shortest path from `AA` (depth 0) to `ZZ` (depth 0).

Note: the small sample maze above has no valid recursive path — a correct Part 2
solution should report that `ZZ` is unreachable. The challenge input used here
is a larger maze where both parts have a finite answer.

## Notes

- Part 1: standard BFS on `(x, y)` with portal teleportation.
- Part 2: BFS on `(x, y, depth)` — outer portals decrement depth, inner portals
  increment depth. Prune states with depth > some reasonable maximum (e.g., 30).
- Parse portal labels by scanning for letter tiles and finding their adjacent passage tile.
