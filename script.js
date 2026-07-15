const themeBtn = document.getElementById("toggle-theme");
const cardContainer = document.querySelector(".card-container");

themeBtn.addEventListener("click", function () {
  cardContainer.classList.toggle("dark-mode");

  if (cardContainer.classList.contains("dark-mode")) {
    themeBtn.innerText = "☀️ Light Mode";
    themeBtn.style.backgroundColor = "#03080f";
    themeBtn.style.color = "#ffffff";
  } else {
    themeBtn.innerText = "🌙 Dark Mode";
    themeBtn.style.backgroundColor = "#f1f5f9";
    themeBtn.style.color = "#000000";
  }
});

const btnMessage = document.getElementById("toggle-btn");
const msgHidden = document.getElementById("hidden-text");

btnMessage.addEventListener("click", function () {
  if (msgHidden.style.display === "none" || msgHidden.style.display === "") {
    msgHidden.style.display = "block";
    btnMessage.innerText = "🙈 Hide Message";
  } else {
    msgHidden.style.display = "none";
    btnMessage.innerText = "👋Say Hello by clicking";
  }
});
