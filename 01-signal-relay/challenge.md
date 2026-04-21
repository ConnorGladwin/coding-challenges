# Challenge 1: Signal Relay

A deep-space probe is transmitting a compressed signal back to Earth. The signal is
a long string of characters. To decode it, you need to find the first position where
a sequence of N *distinct* characters ends.

## Part 1

Find the position of the first character that marks the end of the first **4-character**
sequence where all 4 characters are different.

**Example input:**
```
mjqjpqmgbljsphdztnvjfqwrcgsmlb
```

The first time 4 unique characters appear back-to-back is `jpqm`, ending at position **7**.

More examples:
```
bvwbjplbgvfssssvttjgrytsdzm   → 5
nppdvjthqldpwncqszvftbrmjlhg   → 6
nznrnfrfntjfmvfwmzdfjlvtqnbhcprsg → 10
zcfzfwzzqfrljwzlrfnpqdbhtmscgvjw → 11
```

Your answer is the **position** (1-indexed) of the last character in the first such window.

## Part 2

The full message begins after a **14-character** sequence with all distinct characters.
Using the same input, find that position instead.

Examples:
```
mjqjpqmgbljsphdztnvjfqwrcgsmlb      → 19
bvwbjplbgvfssssvttjgrytsdzm         → 23
nppdvjthqldpwncqszvftbrmjlhg        → 29
nznrnfrfntjfmvfwmzdfjlvtqnbhcprsg   → 26
zcfzfwzzqfrljwzlrfnpqdbhtmscgvjw    → 26
```

## Notes

- Input is a single long string with no whitespace.
- Hint: a sliding window with a set is your friend.
