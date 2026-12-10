const logicPlayground = document.querySelector("#logic-playground");
if (logicPlayground) {
  const gateButtons = document.querySelectorAll(".gate-button");
  const switchA = document.querySelector("#switch-a");
  const switchB = document.querySelector("#switch-b");
  const switchBControl = document.querySelector("#switch-b-control");
  const gateName = document.querySelector("#gate-name");
  const gateExplanation = document.querySelector("#gate-explanation");
  const outputPanel = document.querySelector("#logic-output");
  const outputState = document.querySelector("#output-state");
  const outputBit = document.querySelector("#output-bit");
  const equation = document.querySelector("#logic-equation");
  let gate = "AND";
  const inputs = { A: 0, B: 0 };
  const explanations = {
    AND: "The light turns ON only when both switches are ON.",
    OR: "The light turns ON when A or B (or both) are ON.",
    NOT: "The light does the opposite of switch A. Switch B is not used.",
    XOR: "The light turns ON when exactly one switch is ON, not both."
  };

  function updateOutput() {
    const output = gate === "AND"
      ? inputs.A && inputs.B
      : gate === "OR"
        ? inputs.A || inputs.B
        : gate === "NOT"
          ? Number(!inputs.A)
          : Number(inputs.A !== inputs.B);
    const bit = Number(output);

    switchA.textContent = inputs.A ? "ON" : "OFF";
    switchA.setAttribute("aria-pressed", String(Boolean(inputs.A)));
    switchA.setAttribute("aria-label", `Switch A is ${switchA.textContent}. Click to turn it ${inputs.A ? "OFF" : "ON"}.`);
    switchB.textContent = inputs.B ? "ON" : "OFF";
    switchB.setAttribute("aria-pressed", String(Boolean(inputs.B)));
    switchB.setAttribute("aria-label", `Switch B is ${switchB.textContent}. Click to turn it ${inputs.B ? "OFF" : "ON"}.`);
    switchBControl.hidden = gate === "NOT";
    gateName.textContent = gate;
    gateExplanation.textContent = explanations[gate];
    outputState.textContent = bit ? "Light is ON" : "Light is OFF";
    outputBit.textContent = String(bit);
    outputPanel.classList.toggle("is-on", Boolean(bit));
    equation.textContent = gate === "NOT"
      ? `NOT A = ${bit}`
      : `A ${gate} B = ${bit}`;
  }

  gateButtons.forEach((button) => {
    button.addEventListener("click", () => {
      gate = button.dataset.gate;
      gateButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("is-selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      updateOutput();
    });
  });

  switchA.addEventListener("click", () => {
    inputs.A = Number(!inputs.A);
    updateOutput();
  });
  switchB.addEventListener("click", () => {
    inputs.B = Number(!inputs.B);
    updateOutput();
  });

  updateOutput();
}

const factText = document.querySelector("#fact-text");
const nextFact = document.querySelector("#next-fact");
const factCounter = document.querySelector("#fact-counter");
if (factText && nextFact && factCounter) {
  const facts = [
    "The word “QWERTY” comes from the first six letters on the top row of a common keyboard.",
    "HTTP stands for Hypertext Transfer Protocol, the set of rules used to transfer web pages.",
    "The first version of the World Wide Web was made publicly available in 1991.",
    "A standard byte contains 8 bits.",
    "Ada Lovelace wrote notes describing a method for calculating Bernoulli numbers with Charles Babbage’s Analytical Engine."
  ];
  let currentFact = 0;
  nextFact.addEventListener("click", () => {
    currentFact = (currentFact + 1) % facts.length;
    factText.textContent = facts[currentFact];
    factCounter.textContent = `Fact ${currentFact + 1} of ${facts.length}`;
  });
}

const canvas = document.querySelector("#robot-canvas");
if (canvas) {
  const context = canvas.getContext("2d");
  const startButton = document.querySelector("#start-robot");
  const clearButton = document.querySelector("#clear-path");
  const status = document.querySelector("#robot-status");
  let points = [];
  let isDrawing = false;
  let animationId = 0;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.round(rect.width * ratio));
    canvas.height = Math.max(1, Math.round(rect.height * ratio));
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    drawPath();
  }

  function drawPath(robotPoint) {
    const rect = canvas.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    context.clearRect(0, 0, width, height);
    context.fillStyle = "#fffdf9";
    context.fillRect(0, 0, width, height);
    context.save();
    context.setLineDash([4, 8]);
    context.strokeStyle = "#e8dfd2";
    context.lineWidth = 1;
    for (let x = 20; x < width; x += 28) {
      for (let y = 20; y < height; y += 28) {
        context.beginPath();
        context.arc(x, y, 1, 0, Math.PI * 2);
        context.fillStyle = "#e8dfd2";
        context.fill();
      }
    }
    context.restore();

    if (points.length) {
      context.beginPath();
      context.moveTo(points[0].x * width, points[0].y * height);
      points.slice(1).forEach((point) => context.lineTo(point.x * width, point.y * height));
      context.strokeStyle = "#91a89b";
      context.lineWidth = 6;
      context.lineCap = "round";
      context.lineJoin = "round";
      context.stroke();
    }

    if (robotPoint) {
      context.beginPath();
      context.arc(robotPoint.x * width, robotPoint.y * height, 12, 0, Math.PI * 2);
      context.fillStyle = "#ee8b72";
      context.fill();
      context.lineWidth = 3;
      context.strokeStyle = "#fffdf9";
      context.stroke();
      context.fillStyle = "#544d48";
      context.font = "12px sans-serif";
      context.textAlign = "center";
      context.fillText("🤖", robotPoint.x * width, robotPoint.y * height + 4);
    }
  }

  function pointerPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))
    };
  }

  canvas.addEventListener("pointerdown", (event) => {
    cancelAnimationFrame(animationId);
    isDrawing = true;
    points = [pointerPoint(event)];
    canvas.setPointerCapture(event.pointerId);
    status.textContent = "Keep drawing, then start the robot.";
    drawPath();
  });
  canvas.addEventListener("pointermove", (event) => {
    if (!isDrawing) return;
    const point = pointerPoint(event);
    const previous = points[points.length - 1];
    const distance = Math.hypot(point.x - previous.x, point.y - previous.y);
    if (distance > 0.004) points.push(point);
    drawPath();
  });
  canvas.addEventListener("pointerup", () => { isDrawing = false; });
  canvas.addEventListener("pointercancel", () => { isDrawing = false; });

  startButton.addEventListener("click", () => {
    if (points.length < 2) {
      status.textContent = "Draw a connected line first, then start the robot.";
      return;
    }
    cancelAnimationFrame(animationId);
    const distances = [0];
    for (let i = 1; i < points.length; i += 1) {
      distances.push(distances[i - 1] + Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y));
    }
    const total = distances[distances.length - 1];
    const duration = Math.max(900, total * 3600);
    const startedAt = performance.now();
    status.textContent = "Robot is following your line!";

    function animate(now) {
      const progress = Math.min(1, (now - startedAt) / duration);
      const targetDistance = total * progress;
      let segment = 1;
      while (segment < distances.length - 1 && distances[segment] < targetDistance) segment += 1;
      const segmentLength = distances[segment] - distances[segment - 1] || 1;
      const localProgress = (targetDistance - distances[segment - 1]) / segmentLength;
      const start = points[segment - 1];
      const end = points[segment];
      const robotPoint = {
        x: start.x + (end.x - start.x) * localProgress,
        y: start.y + (end.y - start.y) * localProgress
      };
      drawPath(robotPoint);
      if (progress < 1) {
        animationId = requestAnimationFrame(animate);
      } else {
        status.textContent = "Path complete! Draw another route or try this one again.";
      }
    }

    animationId = requestAnimationFrame(animate);
  });

  clearButton.addEventListener("click", () => {
    cancelAnimationFrame(animationId);
    isDrawing = false;
    points = [];
    drawPath();
    status.textContent = "Path cleared. Draw a new line to get started.";
  });

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
}
