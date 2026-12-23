// When the trailer is on YouTube, put its video ID between the quotes.
const YOUTUBE_ID = "";

if (YOUTUBE_ID) {
  const frame = document.createElement("iframe");
  frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(YOUTUBE_ID);
  frame.title = "THE UNSELECTED trailer";
  frame.allow = "encrypted-media; picture-in-picture; fullscreen";
  frame.allowFullscreen = true;
  document.getElementById("screen").replaceChildren(frame);
}

const viewer = document.getElementById("viewer");
for (const button of document.querySelectorAll(".zoom")) {
  button.addEventListener("click", () => {
    const figure = button.closest("figure");
    const image = button.querySelector("img");
    const big = document.getElementById("v-img");
    big.src = image.src;
    big.alt = image.alt;
    document.getElementById("v-name").textContent = figure.querySelector("h4").textContent;
    document.getElementById("v-text").textContent = figure.querySelector("figcaption p").textContent;
    viewer.showModal();
  });
}
// A click on the dimmed backdrop closes the viewer.
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close();
});
