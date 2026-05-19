const boardSize = 5;
const stones = {
  "1-1": "black",
  "1-2": "white",
  "2-1": "white",
  "2-3": "black",
  "3-2": "black",
  "3-3": "white"
};

const questions = [
  {
    question: "围棋的棋子应该下在哪里？",
    options: [
      { text: "线和线的交叉点上", correct: true },
      { text: "格子的正中间", correct: false },
      { text: "棋盘外面", correct: false }
    ],
    explain: "对，围棋棋子落在交叉点上。"
  },
  {
    question: "一颗棋子上下左右相邻的空点叫什么？",
    options: [
      { text: "气", correct: true },
      { text: "门", correct: false },
      { text: "眼", correct: false }
    ],
    explain: "没错，这些空点叫气，有气的棋子才能留在棋盘上。"
  },
  {
    question: "一颗棋子没有气了，会发生什么？",
    options: [
      { text: "会被对方提走", correct: true },
      { text: "会变成两颗", correct: false },
      { text: "可以随便移动", correct: false }
    ],
    explain: "答对了，没有气的棋子会被提走。"
  }
];

let selectedKey = "1-1";
let quizIndex = 0;
let score = 0;

const board = document.querySelector("#go-board");
const selectedTitle = document.querySelector("#selected-title");
const selectedCopy = document.querySelector("#selected-copy");
const questionText = document.querySelector("#question-text");
const optionsBox = document.querySelector("#options");
const feedback = document.querySelector("#feedback");
const progress = document.querySelector("#quiz-progress");
const nextButton = document.querySelector("#next-question");

function findLiberties(key) {
  const [row, col] = key.split("-").map(Number);
  return [
    [row - 1, col],
    [row + 1, col],
    [row, col - 1],
    [row, col + 1]
  ]
    .filter(([nextRow, nextCol]) => nextRow >= 0 && nextRow < boardSize && nextCol >= 0 && nextCol < boardSize)
    .map(([nextRow, nextCol]) => `${nextRow}-${nextCol}`)
    .filter((pointKey) => !stones[pointKey]);
}

function hintFor(count) {
  if (count === 0) return "没有气时，这颗棋子会被提走。";
  if (count === 1) return "只剩一口气了，要小心被吃掉。";
  return "气越多，棋子越不容易被围住。";
}

function renderBoard() {
  const liberties = selectedKey && stones[selectedKey] ? findLiberties(selectedKey) : [];
  const libertyMap = new Set(liberties);
  board.innerHTML = "";

  for (let row = 0; row < boardSize; row += 1) {
    for (let col = 0; col < boardSize; col += 1) {
      const key = `${row}-${col}`;
      const point = document.createElement("button");
      const stone = stones[key];
      point.type = "button";
      point.className = ["point", stone || "", key === selectedKey ? "selected" : "", libertyMap.has(key) ? "liberty" : ""]
        .filter(Boolean)
        .join(" ");
      point.style.left = `${12.5 + col * 25}%`;
      point.style.top = `${12.5 + row * 25}%`;
      point.setAttribute("role", "gridcell");
      point.setAttribute("aria-label", stone ? `${stone === "black" ? "黑棋" : "白棋"}，${liberties.length} 口气` : "空交叉点");
      point.addEventListener("click", () => {
        selectedKey = key;
        updateSelectedText();
        renderBoard();
      });
      board.appendChild(point);
    }
  }
}

function updateSelectedText() {
  const stone = stones[selectedKey];
  if (!stone) {
    selectedTitle.textContent = "这是一个空交叉点";
    selectedCopy.textContent = "真正下棋时，棋子就会落在这样的交叉点上。";
    return;
  }

  const liberties = findLiberties(selectedKey);
  selectedTitle.textContent = `${stone === "black" ? "黑棋" : "白棋"}有 ${liberties.length} 口气`;
  selectedCopy.textContent = `${hintFor(liberties.length)}绿色圆点标出它上下左右还没有被堵住的位置。`;
}

function renderQuestion() {
  const current = questions[quizIndex];
  progress.textContent = `第 ${quizIndex + 1} / ${questions.length} 题`;
  questionText.textContent = current.question;
  feedback.textContent = "";
  nextButton.classList.remove("visible");
  optionsBox.innerHTML = "";

  current.options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.textContent = option.text;
    button.addEventListener("click", () => answerQuestion(button, option));
    optionsBox.appendChild(button);
  });
}

function answerQuestion(button, selected) {
  const current = questions[quizIndex];
  const optionButtons = Array.from(optionsBox.querySelectorAll(".option"));
  optionButtons.forEach((optionButton) => {
    optionButton.disabled = true;
    const isCorrectAnswer = current.options.find((option) => option.text === optionButton.textContent).correct;
    if (isCorrectAnswer) optionButton.classList.add("correct");
  });

  if (selected.correct) {
    score += 1;
    feedback.textContent = current.explain;
  } else {
    button.classList.add("wrong");
    feedback.textContent = `再想想：${current.explain}`;
  }

  nextButton.textContent = quizIndex === questions.length - 1 ? "查看结果" : "下一题";
  nextButton.classList.add("visible");
}

nextButton.addEventListener("click", () => {
  quizIndex += 1;
  if (quizIndex >= questions.length) {
    progress.textContent = "闯关完成";
    questionText.textContent = score === questions.length ? "满分，今天的小棋手很稳" : `答对 ${score} 题，再练一次会更熟`;
    optionsBox.innerHTML = "";
    feedback.textContent = score === questions.length
      ? "你已经记住了交叉点、气和吃子的基础概念。"
      : "回到知识区复习一下，再来一次很快就能满分。";
    nextButton.textContent = "重新开始";
    nextButton.classList.add("visible");
    quizIndex = -1;
    score = 0;
    return;
  }
  renderQuestion();
});

updateSelectedText();
renderBoard();
renderQuestion();
