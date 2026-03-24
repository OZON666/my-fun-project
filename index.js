const answerEls = document.querySelector(".answer");
const form = document.getElementById("form");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // отменяет отправку формы

  document.getElementById("success").style.display = "block";

  form.style.display = "none";
});
