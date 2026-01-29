function ColorH1() {
  const $colorH1 = document.createElement("h1");
  $colorH1.textContent = "Bunny Colors";

  $colorH1.addEventListener("click", () => {
    document.querySelector("body").classList.toggle("blue");
  });

  return $colorH1;
}

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
  <ColorH1></ColorH1>
`;

  $app.querySelector("ColorH1").replaceWith(ColorH1());
}

render();
