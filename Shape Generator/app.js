let globalCount = 1;

document.getElementById("gen").addEventListener("click", function () {
  const shape = document.querySelector('input[name="shape"]:checked');
  const numberInput = document.getElementById('number');
  const container = document.querySelector('.fin');

  if (!shape) {
    alert("Please select a shape!");
    return;
  }

  if (!numberInput.value || numberInput.value <= 0) {
    alert("Please enter a valid number of shapes!");
    return;
  }

  const shapeType = shape.value;
  const count = parseInt(numberInput.value);

  for (let i = 0; i < count; i++) {
    if (shapeType === "hexagon") {
      const hex = document.createElement("div");
      hex.classList.add("shape", "hexagon");

      const content = document.createElement("div");
      content.classList.add("hexagon-content");
      content.textContent = globalCount++;

      hex.appendChild(content);
      container.appendChild(hex);
    } else if (shapeType === "triangle") {
      const tri = document.createElement("div");
      tri.classList.add("shape", "triangle");

      const content = document.createElement("div");
      content.classList.add("triangle-content");
      content.textContent = globalCount++;

      tri.appendChild(content);
      container.appendChild(tri);
    } else {
      const div = document.createElement("div");
      div.classList.add("shape", shapeType);
      div.textContent = globalCount++;
      container.appendChild(div);
    }
  }
});
