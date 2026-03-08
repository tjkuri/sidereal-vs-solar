# Earth Rotation Visualization

A browser-based animation illustrating the difference between a **sidereal day** and a **solar day**, and how that difference accumulates over a year.

## Purpose

Most people think of a "day" as the 24-hour period it takes for the sun to return to the same position in the sky (e.g., noon to noon). But that's actually the *solar day*. The earth also has a *sidereal day* — the time for one true 360° axial rotation relative to distant stars — which is about 4 minutes shorter.

This animation makes that difference visible: both counters tick at slightly different rates, and after one full orbit you can see the sidereal count is ahead by ~1.

## The Math

### Sidereal Day
A sidereal day is simply one full axial rotation — 360°. The counter increments every time the earth's marker line returns to the same orientation in world space.

### Solar Day
A solar day is the time for the sun to return to the same position in the sky as seen from earth's surface. Because the earth is also moving along its orbit (in the same rotational direction), the sun's position shifts slightly each sidereal day. The earth must rotate a little *past* 360° to "catch up" — making the solar day slightly longer.

In this simulation:
- Axial rotation rate: **1°/frame**
- Orbital rate: **0.001 rad/frame** (~0.057°/frame), CCW — same direction as axial rotation

The solar day counter tracks when the marker line re-aligns with the sun:

```
solarDays = (totalRotationRad + orbitAngle + π/2) / 2π
```

Where `totalRotationRad` is the *accumulated* axial rotation (never reset), and `π/2` is the initial phase offset so the counter starts at 0.

The rate at which this value increases is `(1°/frame + 0.057°/frame)`, giving a solar day period of:

```
2π / (π/180 + 0.001) ≈ 340 frames   [solar day]
2π / (π/180)          ≈ 360 frames   [sidereal day]
```

Solar day > sidereal day ✓

### The 366 vs 365 Relationship
Over one full orbit, the earth completes one more sidereal rotation than solar day. This is because the orbit itself contributes one full "free" rotation relative to the stars — the earth has gone all the way around the sun, so from the perspective of distant stars it has rotated 366 times, even though the sun only rose and set 365 times.

This is the same reason a year has 365 *solar* days but 366 *sidereal* days.

### Day/Night Shading
The earth SVG uses a `linearGradient` (day side: `royalblue`, night side: `#050518`) with its `gradientTransform` updated every frame to keep the lit half facing the sun, regardless of the earth's rotation:

```
localSunAngle = atan2(sunY - earthY, sunX - earthX) - rotationAngle
gradientTransform = rotate(localSunAngle - 180, cx, cy)
```

The `- rotationAngle` term undoes the SVG's CSS rotation so the gradient stays fixed in world space.

## Running

Open `animation.html` directly in a browser — no build step or server needed.

```
open animation.html
```
