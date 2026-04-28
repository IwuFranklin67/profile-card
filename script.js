const helloButton = document.getElementById("helloButton");
const message = document.getElementById("message");

helloButton.addEventListener("click", function () {
  message.classList.toggle("hidden");
  if (message.classList.contains("hidden")) {
    helloButton.textContent = "Say Hello";
  } else {
    helloButton.textContent = "Hide Message";
  }
});
