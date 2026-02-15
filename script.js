document.addEventListener("DOMContentLoaded", function () {

  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const message = document.getElementById("message");

  // Fade transition before redirect
  yesBtn.addEventListener("click", () => {
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 1s ease";

    setTimeout(() => {
      window.location.href = "yes.html";
    }, 1000);
  });

  // NO click
  noBtn.addEventListener("click", () => {
    message.innerHTML =
      "No is not an option 😌 It's me and you together forever 💖";
  });

  // NO runs away
  noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 300 - 150;
    const y = Math.random() * 200 - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
  });

});
