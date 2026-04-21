# Challenge 8: The Cipher Machine

A vintage cipher machine uses seven-segment displays to output encoded numbers.
Each digit (0–9) lights up a specific subset of the seven segments (a–g).
Due to faulty wiring, the segment labels are scrambled differently for each display unit.

## Input format

Each line has two parts separated by ` | `:

```
be cfbegad cbdgef fgaecd cgeb fdcge agebfd fecdb fabcd edb | fdgacbe cefdb cefbgd gcbe
edbfga begcd cbg gc gcadebf fbgde acbgfd abcde gcdbe fcgedb | gcb cgeb cgeb gcb
...
```

Left side: 10 signal patterns (the 10 possible digits, scrambled).
Right side: 4 output digits (also scrambled).

Segment counts per digit:
- 0: 6 segments   1: 2   2: 5   3: 5   4: 4
- 5: 5   6: 6   7: 3   8: 7   9: 6

## Part 1

Count how many times digits **1, 4, 7, or 8** appear in the output values.
These are identifiable by their unique segment counts (2, 4, 3, 7 respectively).

**Example answer: 26.**

## Part 2

Deduce the full wiring for each display unit and decode all four output digits,
forming a 4-digit number per line.

Sum all the 4-digit output numbers.

**Example answer: 61229.**

## Deduction hints

- **1** has 2 segments. **7** has 3 — the extra segment over 1 identifies wire `a`.
- **4** has 4 segments. Its two segments not in 1 identify wires `b` and `d`.
- Among 5-segment digits (2, 3, 5): only **3** contains both segments of 1.
- Among 6-segment digits (0, 6, 9): only **6** is missing one segment of 1.
- Continue until all mappings are known.

## Notes

- Each line is independent — the scrambling is different per line.
- A systematic constraint-solving approach works; brute-force permutation search (7! = 5040) also works.
