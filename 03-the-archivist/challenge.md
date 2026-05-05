# Challenge 3: The Archivist

The ancient library uses a peculiar filing system. Documents are stored in stacks,
and the archivist moves documents between stacks one at a time according to
a manifest of instructions.

## Input format

The input has two sections separated by a blank line.

**Section 1** — the initial stacks (drawn vertically; top of each stack is at the top of the diagram, bottom at the bottom, column numbers on the final line):

```
    [D]    
[N] [C]    
[Z] [M] [P]
 1   2   3 
```

Stack 1: Z (bottom), N (top)
Stack 2: M (bottom), C, D (top)
Stack 3: P

**Section 2** — move instructions:

```
move 1 from 2 to 1
move 3 from 1 to 3
move 2 from 2 to 1
move 1 from 1 to 2
```

Each instruction: take N crates from the top of stack SRC and move them to stack DST,
one at a time (so the order is reversed).

## Part 1

Simulate all moves. After all moves are complete, read the **top crate of each stack**
left to right to form a message.

For the example above the answer is **CMZ**.

## Part 2

The archivist upgrades to a newer crane that can lift multiple crates at once,
preserving their order (no reversal).

With the same instructions applied to the same initial stacks, what are the top crates?

For the example above the answer is **MCD**.

## Notes

- Crates are labelled with single uppercase letters.
- There may be up to 9 stacks and hundreds of move instructions in a real input.
- Parsing the initial stack diagram is the trickiest part — work column by column.
