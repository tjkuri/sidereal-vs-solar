// sun and earth div
const sun_div = document.querySelector('.sun_div');
const earth_div = document.querySelector('.earth_div');
// the earth svg
const earth_svg = document.getElementById('earth_svg');
// elements inside the earth svg
const earth_circle = document.getElementById('earth_svg_circle');
const earth_line = document.getElementById('earth_svg_line');
const myGradient = document.getElementById('myGradient');

// Get the center of the screen
const screenWidth = window.innerWidth;
const screenHeight = window.innerHeight;

// Sizes of the orbs
const sunRadius = 60; // Adjust the radius as needed
const earthRadius = 50; // Adjust the radius as needed
const orbitRadius = 200; // Adjust the orbit radius as needed

// Set the initial size/position of the elements
sun_div.style.width = sunRadius * 2 + 'px';
sun_div.style.height = sunRadius * 2 + 'px';
earth_div.style.width = earthRadius * 2 + 'px';
earth_div.style.height = earthRadius * 2 + 'px';

earth_svg.setAttribute('width', earthRadius * 2);
earth_svg.setAttribute('height', earthRadius * 2);

earth_circle.setAttribute('cx', earthRadius);
earth_circle.setAttribute('cy', earthRadius);
earth_circle.setAttribute('r', earthRadius / 1.4);

earth_line.setAttribute('stroke', 'white');
earth_line.setAttribute('stroke-width', '2px');
earth_line.setAttribute('x1', earthRadius);
earth_line.setAttribute('y1', earthRadius);
earth_line.setAttribute('x2', earthRadius);
earth_line.setAttribute('y2', earthRadius + 60);

// Initial vars
let orbitOffset = (90 * Math.PI/180)
let orbitAngle = 0 - orbitOffset;
let rotationAngle = 0 
let rotationCounter = 0;

let totalRotationDeg = 0;



function animate() {

  // Calculate the earth's position based on the angle
  const x = screenWidth / 2 + orbitRadius * Math.cos(orbitAngle);
  const y = screenHeight / 2 + orbitRadius * Math.sin(orbitAngle);

  earth_div.style.left = x - earthRadius + 'px';
  earth_div.style.top = y - earthRadius + 'px';

  rotationAngle -= 1; // Adjust rotation speed
  totalRotationDeg += 1;
  orbitAngle -= 0.001; // CCW orbit (same direction as earth's rotation)
  earth_svg.style.transform = `rotate(${rotationAngle}deg)`;

  // Rotate gradient and line to always face the sun
  const sunWorldAngle = Math.atan2(screenHeight / 2 - y, screenWidth / 2 - x) * 180 / Math.PI;
  const localSunAngle = sunWorldAngle - rotationAngle;
  myGradient.setAttribute('gradientTransform', `rotate(${localSunAngle - 180}, 50, 50)`);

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

  document.getElementById('orbitCounter').textContent = "Orbits Completed: " + orbits.toFixed(3);
  document.getElementById('rotationCounter').textContent = "Sidereal Days (Axial Rotations): " + siderealDays.toFixed(2);
  document.getElementById('solarDayCounter').textContent = "Solar Days: " + solarDays.toFixed(2);

  requestAnimationFrame(animate);
}
animate();