/* ---------------------------
   GRADIENT SPHERE
--------------------------- */
function initSphere(sphereId = "sphere") {
  const sphere = document.getElementById(sphereId);
  if (!sphere) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let sphereX = mouseX, sphereY = mouseY;

  let color1 = randomColor();
  let color2 = randomColor();
  let targetColor1 = randomColor();
  let targetColor2 = randomColor();
  let colorProgress = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX - sphere.offsetWidth / 2;
    mouseY = e.clientY - sphere.offsetHeight / 2;
  });

  function animate() {
    sphereX += (mouseX - sphereX) * 0.1;
    sphereY += (mouseY - sphereY) * 0.1;
    sphere.style.transform = `translate(${sphereX}px, ${sphereY}px)`;

    colorProgress += 0.002;
    if (colorProgress > 1) {
      colorProgress = 0;
      color1 = targetColor1;
      color2 = targetColor2;
      targetColor1 = randomColor();
      targetColor2 = randomColor();
    }

    const c1 = lerpColor(color1, targetColor1, colorProgress);
    const c2 = lerpColor(color2, targetColor2, colorProgress);
    sphere.style.background = `radial-gradient(circle at center, ${c1} 0%, ${c2} 70%, transparent 100%)`;

    requestAnimationFrame(animate);
  }

  animate();
}

/* ---------------------------
   BACKGROUND GRID
--------------------------- */
function initBackground(gridId = "background-grid", maxTranslate = 20, maxScale = 1.05) {
  const grid = document.getElementById(gridId);
  if (!grid) return;

  let centerX = window.innerWidth / 2;
  let centerY = window.innerHeight / 2;

  let currentX = 0, currentY = 0;

  window.addEventListener("resize", () => {
    centerX = window.innerWidth / 2;
    centerY = window.innerHeight / 2;
  });

  document.addEventListener("mousemove", (e) => {
    const targetX = -(e.clientX - centerX) / centerX * maxTranslate;
    const targetY = -(e.clientY - centerY) / centerY * maxTranslate;

    currentX += (targetX - currentX) * 0.05;
    currentY += (targetY - currentY) * 0.05;

    grid.style.transform = `translate(${currentX}px, ${currentY}px) scale(${maxScale})`;
  });
}

/* ---------------------------
   TYPING EFFECT
--------------------------- */
function typeEffect(text, elementId, speed = 200, callback) {
  const element = document.getElementById(elementId);
  element.textContent = "";
  let index = 0;

  function typeChar() {
    if (index < text.length) {
      element.textContent += text[index];
      index++;
      setTimeout(typeChar, speed);
    } else if (callback) {
      callback();
    }
  }

  typeChar();
}

function randomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r},${g},${b})`;
}

function lerpColor(c1, c2, t) {
  const [r1,g1,b1] = c1.match(/\d+/g).map(Number);
  const [r2,g2,b2] = c2.match(/\d+/g).map(Number);
  const r = Math.round(r1 + (r2 - r1) * t);
  const g = Math.round(g1 + (g2 - g1) * t);
  const b = Math.round(b1 + (b2 - b1) * t);
  return `rgb(${r},${g},${b})`;
}

/* ---------------------------
   SITE LOAD SEQUENCE
--------------------------- */
window.addEventListener("load", () => {
  anime({
    targets: "#loading-screen",
    opacity: [1, 0],
    duration: 900,
    easing: "easeOutExpo",
    complete: () => {
      document.getElementById("loading-screen").style.display = "none";

      anime({
        targets: "#site",
        opacity: [0, 1],
        duration: 900,
        easing: "easeOutExpo",
        complete: () => {
          initSphere();
          initBackground();

          anime({
            targets: "#hero-title",
            opacity: [0, 1],
            translateY: [-40, 0],
            duration: 1200,
            easing: "easeOutExpo",
            complete: () => {
              typeEffect("CVHNupsXD", "typed-name", 200);
            }
          });

          anime({
            targets: "#hero-sub",
            opacity: [0, 1],
            translateY: [-20, 0],
            delay: 200 + 200 * 10 + 1200,
            duration: 1200,
            easing: "easeOutExpo"
          });
        }
      });
    }
  });
});
