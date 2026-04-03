let allQuestions = [];

// LOAD JSON
fetch("questions.json")
  .then(res => res.json())
  .then(data => {
    allQuestions = data;
    renderList(data);
  });

// RENDER QUESTIONS
function renderList(data) {
  let list = document.getElementById("questionList");
  list.innerHTML = "";

  data.forEach(q => {
    let div = document.createElement("div");
    div.className = "question-item";

    div.innerHTML = `
      ${q.question}
      <span class="${q.difficulty}">(${q.difficulty})</span>
    `;

    div.onclick = () => showQuestion(q);
    list.appendChild(div);
  });
}

// SHOW QUESTION
function showQuestion(q) {
  document.getElementById("title").innerText = q.question;
  document.getElementById("difficulty").innerHTML =
    `<span class="${q.difficulty}">${q.difficulty.toUpperCase()}</span>`;

  typeWriter(q.answer);
}

// TYPING EFFECT
function typeWriter(text) {
  let i = 0;
  let box = document.getElementById("answer");
  box.innerHTML = "";

  function type() {
    if (i < text.length) {
      box.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, 15);
    }
  }

  type();
}

// SEARCH
function searchQuestions(value) {
  let filtered = allQuestions.filter(q =>
    q.question.toLowerCase().includes(value.toLowerCase())
  );
  renderList(filtered);
}

// FILTER CATEGORY
function filterCategory(category) {
  let filtered = category === "all"
    ? allQuestions
    : allQuestions.filter(q => q.category === category);

  renderList(filtered);
}

// SWITCH SECTIONS
function switchSection(section) {
  document.getElementById("qaSection").style.display =
    section === "qa" ? "block" : "none";

  document.getElementById("projectSection").style.display =
    section === "projects" ? "block" : "none";
}