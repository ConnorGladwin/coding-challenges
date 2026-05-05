# Challenge 6: The Power Grid

A city's power grid is modelled as a directed graph of substations. Power can only
flow from a substation to its listed destinations. You are an engineer diagnosing
outages and planning maintenance.

## Input format

Each line lists a substation and the substations it feeds directly:

```
COM)B
B)C
C)D
D)E
E)F
B)G
G)H
D)I
E)J
J)K
K)L
```

`A)B` means A feeds B (B orbits A in the original problem, but here: A → B).

The example above (without `YOU` and `SAN`) is used for Part 1.
Part 2 uses an **extended example** that adds `YOU` and `SAN`; see below.

## Part 1

Count the total number of **direct and indirect connections**.

A direct connection: A feeds B (depth 1).
An indirect connection: A feeds … feeds B (depth 2+).

For the example: `COM` indirectly powers `D` (via B, C) — that is one indirect connection,
but also counts B and C as separate connections. Sum all depths from root `COM`.

For the original 11-edge example the total is **42**.

## Part 2

You need to move from the node you are currently connected to (`YOU`) to the node
that `SAN` is connected to.

Find the **minimum number of connection transfers** required (each hop is one transfer).

**Extended example input:**
```
COM)B
B)C
C)D
D)E
E)F
B)G
G)H
D)I
E)J
J)K
K)L
K)YOU
I)SAN
```

`YOU` is at K, `SAN` is at I. The path K→J→E→D→I is 4 transfers. Answer = **4**.

Note: the actual input for this challenge in `input.txt` is its own graph
(different from the example). Apply both parts to that graph.

## Notes

- Build a tree rooted at `COM`.
- Part 1: sum the depth of every node.
- Part 2: find the lowest common ancestor of `YOU`'s parent and `SAN`'s parent,
  then sum their distances to that ancestor.
