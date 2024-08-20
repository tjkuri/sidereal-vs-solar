const sun = document.querySelector('.sun');
const earth = document.querySelector('.earth');

const earth_svg = document.getElementById('earth_svg');
const earth_circle = document.getElementById('earth_circle');
const earth_line = document.getElementById('earth_line')

// Get the center of the screen
const screenWidth = window.innerWidth;
const screenHeight = window.innerHeight;
const sunRadius = 60; // Adjust the radius as needed
const earthRadius = 50; // Adjust the radius as needed
const orbitRadius = 200; // Adjust the orbit radius as needed

// Initial position of the earth
let orbitOffset = (90 * Math.PI/180)
let orbitAngle = 0 - orbitOffset;
let rotationOffset = 90
let rotationAngle = 0 + rotationOffset;
let rotationCounter = 0;

const solarDayThreshold = 360.5 + orbitOffset;
let solarDayCount = 0;

function animate() {

  // Calculate the earth's position based on the angle
  const x = screenWidth / 2 + orbitRadius * Math.cos(orbitAngle);
  const y = screenHeight / 2 + orbitRadius * Math.sin(orbitAngle);

  earth.style.left = x - earthRadius + 'px';
  earth.style.top = y - earthRadius + 'px';
  earth.style.transform = `rotate(${rotationAngle}deg)`;

  rotationAngle += 1; // Adjust rotation speed
  orbitAngle += 0.001; // Adjust the speed of the orbit

  // if (orbitAngle + orbitOffset >= solarDayThreshold) {
  //   solarDayCount++;
  //   document.getElementById('solarDayCounter').textContent = "Solar Days: " + solarDayCount;
  //   orbitAngle = orbitAngle % (solarDayThreshold - orbitOffset); // Reset angle within orbit
  // }

  if (rotationAngle - 90 >= 360) {
    rotationCounter++;
    document.getElementById('rotationCounter').textContent = "Rotations on Axis (Human Day): " + rotationCounter;
    rotationAngle %= 360; // Reset angle
  }
  document.getElementById('angle_display').textContent = "Degrees Orbited: " + Math.floor(180/Math.PI * (orbitAngle + orbitOffset))

  requestAnimationFrame(animate);
}

// Set the initial size of the elements
sun.style.width = sunRadius * 2 + 'px';
sun.style.height = sunRadius * 2 + 'px';
earth.style.width = earthRadius * 2 + 'px';
earth.style.height = earthRadius * 2 + 'px';


earth_svg.setAttribute('width', earthRadius * 2);
earth_svg.setAttribute('height', earthRadius * 2);

earth_circle.setAttribute('cx', earthRadius);
earth_circle.setAttribute('cy', earthRadius);
earth_circle.setAttribute('r', earthRadius / 1.4);

earth_line.setAttribute('stroke-width', '2px');
earth_line.setAttribute('x1', earthRadius);
earth_line.setAttribute('y1', earthRadius);
earth_line.setAttribute('x2', earthRadius - 100);
earth_line.setAttribute('y2', earthRadius);

animate();