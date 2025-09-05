/* ===================== Setup ===================== */
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Canvas fijo: 400 x 500
canvas.width = 400;
canvas.height = 500;

/* Paleta minimalista en tonos rojos */
const PALETTE = [
  "#fee2e2", // rojo muy claro (casi rosa)
  "#fecaca", // rojo claro
  "#f87171", // rojo medio
  "#ef4444", // rojo intenso
  "#b91c1c"  // rojo oscuro
];

/* Devuelve un color aleatorio de la paleta */
function randomColor() {
  return PALETTE[Math.floor(Math.random() * PALETTE.length)];
}

/* ===================== Clase Circle ===================== */
class Circle {
  constructor(x, y, radius, color, text, speed) {
    this.posX = x;
    this.posY = y;
    this.radius = radius;
    this.color = color;
    this.text = String(text ?? "");
    this.speed = speed;

    // Dirección aleatoria
    this.dx = (Math.random() < 0.5 ? -1 : 1) * this.speed;
    this.dy = (Math.random() < 0.5 ? -1 : 1) * this.speed;
  }

  draw(context) {
    context.beginPath();

    // Texto centrado
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "bold 12px system-ui, Arial, sans-serif";
    context.fillStyle = "#7f1d1d"; // texto rojo oscuro
    context.fillText(this.text, this.posX, this.posY);

    // Círculo (contorno)
    context.lineWidth = 2;
    context.strokeStyle = this.color;
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false);
    context.stroke();

    context.closePath();
  }

  update(context) {
    let nextX = this.posX + this.dx;
    let nextY = this.posY + this.dy;

    // Rebote horizontal
    if (nextX - this.radius < 0) {
      nextX = this.radius;
      this.dx = Math.abs(this.dx);
      this.color = randomColor();
    } else if (nextX + this.radius > canvas.width) {
      nextX = canvas.width - this.radius;
      this.dx = -Math.abs(this.dx);
      this.color = randomColor();
    }

    // Rebote vertical
    if (nextY - this.radius < 0) {
      nextY = this.radius;
      this.dy = Math.abs(this.dy);
      this.color = randomColor();
    } else if (nextY + this.radius > canvas.height) {
      nextY = canvas.height - this.radius;
      this.dy = -Math.abs(this.dy);
      this.color = randomColor();
    }

    this.posX = nextX;
    this.posY = nextY;

    this.draw(context);
  }
}

/* ===================== Generación de círculos ===================== */
const arrayCircle = [];
const N = 10;

(function spawnCircles() {
  for (let i = 0; i < N; i++) {
    const radius = Math.floor(Math.random() * 21) + 15; // 15–35
    const x = Math.random() * (canvas.width  - 2 * radius) + radius;
    const y = Math.random() * (canvas.height - 2 * radius) + radius;
    const speed = Math.random() * 2 + 1.5;
    const color = randomColor();
    const text  = i + 1;

    arrayCircle.push(new Circle(x, y, radius, color, text, speed));
  }
})();

/* ===================== Animación ===================== */
function loop() {
  requestAnimationFrame(loop);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const c of arrayCircle) c.update(ctx);
}
loop();
