# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A simple browser-based solar system animation. Open `animation.html` directly in a browser — no build step, no dependencies, no server required.

## Architecture

- `animation.html` — HTML structure with inline CSS. Contains the sun (`.sun_div`) and earth (`.earth_div`) elements. The earth contains an inline SVG (`#earth_svg`) with a day/night gradient circle and an axial marker line. Three `<h4>` counters display orbits, sidereal days, and solar days.
- `script.js` — All animation logic. Uses `requestAnimationFrame` to drive a loop that:
  - Decrements `orbitAngle` each frame (CCW orbit, same direction as earth's rotation)
  - Decrements `rotationAngle` each frame to spin the earth SVG
  - Updates `gradientTransform` each frame so the day/night split always faces the sun
  - Displays live decimal counters for orbits completed, sidereal days, and solar days

## Key Variables

- `orbitRadius` — distance from center of screen to earth (pixels)
- `sunRadius` / `earthRadius` — sizes of the orbs (pixels)
- `orbitAngle` decrements by `0.001` rad/frame (CCW); `rotationAngle` decrements by `1` deg/frame
- `orbitOffset` — `π/2`, starts the orbit so earth begins directly above the sun
- `totalRotationDeg` — continuously accumulates axial rotation without resetting (unlike `rotationAngle` which resets every 360°); used for the solar day formula
- `rotationCounter` — integer count of completed sidereal rotations

## Day Counting Logic

- **Sidereal days**: `rotationCounter + (-rotationAngle / 360)` — ticks each time the axial marker line returns to the same world-space direction
- **Solar days**: `(totalRotationRad + orbitAngle + orbitOffset) / (2π)` — ticks each time the marker line re-aligns with the sun; slightly slower than sidereal because the earth must rotate past 360° to catch up to the sun's new position
- After one full orbit, sidereal count exceeds solar count by ~1, illustrating the 366 vs 365 day relationship
