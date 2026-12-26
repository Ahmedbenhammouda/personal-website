// Get the quiz form and listen for the submit button
const quiz = document.getElementById("quiz");

quiz.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const questions = quiz.querySelectorAll("fieldset");
  let score = 0;
  let answers = "";

  // Check the questions one by one
  for (let i = 0; i < questions.length; i++) {
    const chosen = questions[i].querySelector("input:checked").value;
    const correct = questions[i].dataset.answer; // reads data-answer in the HTML

    if (chosen === correct) {
      score = score + 1;
    }
    answers += "<li>" + correct + "</li>";
  }

  // Show the score and the correct answers
  document.getElementById("result").innerHTML =
    "<h2>Your score: " + score + " / " + questions.length + "</h2>" +
    "<h3>Correct answers</h3><ol>" + answers + "</ol>";
});
