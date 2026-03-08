// Starfield
const canvas = document.getElementById('starfield');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const ctx = canvas.getContext('2d');
for (let i = 0; i < 250; i++) {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height;
  const r = Math.random() * 1.2 + 0.2;
  const a = (0.4 + Math.random() * 0.6).toFixed(2);
  ctx.fillStyle = `rgba(255,255,255,${a})`;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

// DOM
const sun_div = document.querySelector('.sun_div');
const earth_div = document.querySelector('.earth_div');
const earth_svg = document.getElementById('earth_svg');
const earth_circle = document.getElementById('earth_svg_circle');
const earth_line = document.getElementById('earth_svg_line');
const myGradient = document.getElementById('myGradient');
const orbitalPath = document.getElementById('orbital-path');
const pauseBtn = document.getElementById('pause-btn');
const speedSlider = document.getElementById('speed-slider');
const speedValueEl = document.getElementById('speed-value');
const orbitCounterEl = document.getElementById('orbitCounter');
const siderealEl = document.getElementById('rotationCounter');
const solarEl = document.getElementById('solarDayCounter');
const leapFill = document.getElementById('leap-bar-fill');
const leapFractionEl = document.getElementById('leapFraction');

const screenWidth = window.innerWidth;
const screenHeight = window.innerHeight;

const sunRadius = 60;
const earthRadius = 50;
const orbitRadius = 270;
const AXIS_TILT_DEG = 23.5; // degrees from vertical, fixed in world space

// Size elements
sun_div.style.width = sunRadius * 2 + 'px';
sun_div.style.height = sunRadius * 2 + 'px';
earth_div.style.width = earthRadius * 2 + 'px';
earth_div.style.height = earthRadius * 2 + 'px';
earth_svg.setAttribute('width', earthRadius * 2);
earth_svg.setAttribute('height', earthRadius * 2);

// Orbital path ring (centered on sun)
orbitalPath.style.width = orbitRadius * 2 + 'px';
orbitalPath.style.height = orbitRadius * 2 + 'px';
orbitalPath.style.left = (screenWidth / 2 - orbitRadius) + 'px';
orbitalPath.style.top = (screenHeight / 2 - orbitRadius) + 'px';

// State
const orbitOffset = Math.PI / 2;
let orbitAngle = -orbitOffset;
let rotationAngle = 0;
let rotationCounter = 0;
let totalRotationDeg = 0;
let isPaused = false;
let lastSiderealInt = 0;
let lastSolarInt = 0;

// Controls
speedSlider.addEventListener('input', () => {
  speedValueEl.textContent = parseFloat(speedSlider.value).toFixed(1) + '×';
});

pauseBtn.addEventListener('click', () => {
  isPaused = !isPaused;
  pauseBtn.textContent = isPaused ? 'Play' : 'Pause';
  if (!isPaused) requestAnimationFrame(animate);
});

function flash(el) {
  el.classList.remove('flash');
  void el.offsetWidth; // force reflow to restart transition
  el.classList.add('flash');
  setTimeout(() => el.classList.remove('flash'), 500);
}

function animate() {
  if (!isPaused) {
    const speed = parseFloat(speedSlider.value);

    // Advance simulation
    orbitAngle -= 0.001 * speed;
    rotationAngle -= speed;
    totalRotationDeg += speed;

    // Earth position
    const x = screenWidth / 2 + orbitRadius * Math.cos(orbitAngle);
    const y = screenHeight / 2 + orbitRadius * Math.sin(orbitAngle);
    earth_div.style.left = x - earthRadius + 'px';
    earth_div.style.top = y - earthRadius + 'px';
    earth_svg.style.transform = `rotate(${rotationAngle}deg)`;

    // Day/night gradient: keep lit side facing sun
    const sunWorldAngle = Math.atan2(screenHeight / 2 - y, screenWidth / 2 - x) * 180 / Math.PI;
    const localSunAngle = sunWorldAngle - rotationAngle;
    myGradient.setAttribute('gradientTransform', `rotate(${localSunAngle - 180}, 50, 50)`);

    // Axial tilt: line stays fixed in world space at (90° - 23.5°) = 66.5° from +x
    // Counteract the SVG's CSS rotation to hold the line in world space
    const worldAxisAngleDeg = 90 - AXIS_TILT_DEG;
    const localAxisRad = (worldAxisAngleDeg - rotationAngle) * Math.PI / 180;
    const axisLen = earthRadius * 0.9;
    earth_line.setAttribute('x1', earthRadius - axisLen * Math.cos(localAxisRad));
    earth_line.setAttribute('y1', earthRadius - axisLen * Math.sin(localAxisRad));
    earth_line.setAttribute('x2', earthRadius + axisLen * Math.cos(localAxisRad));
    earth_line.setAttribute('y2', earthRadius + axisLen * Math.sin(localAxisRad));

    // Reset rotationAngle each full rotation (keeps CSS value small)
    if (Math.abs(rotationAngle) >= 360) {
      rotationCounter++;
      rotationAngle %= 360;
    }

    // Continuous decimal counters
    const siderealDays = rotationCounter + (-rotationAngle / 360);
    const totalRotationRad = totalRotationDeg * Math.PI / 180;
    const solarDays = (totalRotationRad + orbitAngle + orbitOffset) / (2 * Math.PI);
    const orbits = -(orbitAngle + orbitOffset) / (2 * Math.PI);
    const leapProgress = (orbits * 0.2422) % 1;

    // Flash when a new whole day increments
    const siderealInt = Math.floor(siderealDays);
    const solarInt = Math.floor(solarDays);
    if (siderealInt > lastSiderealInt) { lastSiderealInt = siderealInt; flash(siderealEl); }
    if (solarInt > lastSolarInt) { lastSolarInt = solarInt; flash(solarEl); }

    // Update HUD
    orbitCounterEl.textContent = orbits.toFixed(3);
    siderealEl.textContent = siderealDays.toFixed(2);
    solarEl.textContent = solarDays.toFixed(2);
    leapFill.style.width = (leapProgress * 100).toFixed(1) + '%';
    leapFractionEl.textContent = leapProgress.toFixed(2);

    requestAnimationFrame(animate);
  }
}

animate();
