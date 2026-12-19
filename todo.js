function SaveImageLink(imageLink) {
  const savedData = JSON.stringify({ url: imageLink });
  localStorage.setItem("sliderBackground", savedData);
}
function setBackgroundImage() {
  const savedRaw = localStorage.getItem("sliderBackground");
  const savedData = JSON.parse(savedRaw);
  const savedImageLink = savedData.url;
  document.getElementById("to_do_input").value = savedImageLink;
  document.body.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("${savedImageLink.replace(/"/g, "%22")}")`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.minHeight = "100vh";
}
function clearBackgroundImage() {
  localStorage.removeItem("sliderBackground");
  document.getElementById("to_do_input").value = "";
  document.body.style.backgroundImage = `linear-gradient(rgb(255, 255, 255), rgb(152, 209, 255))`;
  document.body.style.transition = "background-color 0.2s ease-in-out, border-color 0.2s ease-in-out";
}
document.getElementById("save-list-btn").addEventListener("click", (event) => {
  event.preventDefault();
  const imageLink = document.getElementById("to_do_input").value.trim();
  SaveImageLink(imageLink);
  setBackgroundImage();
});

document.getElementById("clear-list-btn").addEventListener("click", (event) => {
  event.preventDefault();
  clearBackgroundImage();
});
document.addEventListener("DOMContentLoaded", setBackgroundImage);