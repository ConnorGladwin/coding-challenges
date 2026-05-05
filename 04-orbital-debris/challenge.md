# Challenge 4: Orbital Debris

A space station is tracking thousands of debris objects. Each object moves in a
straight line at constant velocity. You need to predict collisions and clear paths.

## Input format

Each line describes one debris object in the format `p=x,y v=vx,vy`:

```
p=0,4 v=3,-3
```

Position and velocity are integers (velocities can be negative).

**Example (bounding area 11 wide, 7 tall):**
```
p=0,4 v=3,-3
p=6,3 v=-1,-3
p=10,3 v=-1,2
p=2,0 v=2,-1
p=0,0 v=1,3
p=3,0 v=-2,-2
p=7,6 v=-1,-3
p=3,0 v=-1,-2
p=9,3 v=2,3
p=7,3 v=-1,2
p=2,4 v=2,-3
p=9,5 v=-3,-3
```

## Part 1

After exactly **100 seconds**, objects wrap around when they leave the bounding area
(`x` wraps in `[0, width)`, `y` wraps in `[0, height)`).

Divide the area into four quadrants (ignore objects on the exact middle row or column).
Count the objects in each quadrant and multiply the four counts together.
This is the **safety factor**.

For the example (11×7), after 100 seconds the safety factor is **12**.

For the real input use a bounding area of **101 wide, 103 tall**.

## Part 2

The debris cloud occasionally self-organises into a recognisable shape.
Find the **earliest time** (in seconds, starting from t=1) at which the objects
arrange themselves so that **no two objects share the same position**.

The answer is the number of seconds elapsed.

## Notes

- Position at time t: `(px + vx*t) mod width`, `(py + vy*t) mod height`.
- For Part 2, the Chinese Remainder Theorem can help if the pattern repeats
  independently on each axis — look for the time with minimum x-spread and
  minimum y-spread separately, then combine.
