const app = getApp();

const questions = [
  {
    question: "围棋的棋子应该下在哪里？",
    options: [
      { text: "线和线的交叉点上", correct: true },
      { text: "格子的正中间", correct: false },
      { text: "棋盘外面", correct: false }
    ],
    explain: "对啦！围棋棋子落在交叉点上。"
  },
  {
    question: "一颗棋子上下左右相邻的空点叫什么？",
    options: [
      { text: "气", correct: true },
      { text: "门", correct: false },
      { text: "家", correct: false }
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
    explain: "答对啦！没有气的棋子会被提走。"
  }
];

Page({
  data: {
    questions,
    currentIndex: 0,
    current: questions[0],
    score: 0,
    answered: false,
    selectedText: "",
    isCorrect: false,
    feedback: "",
    finished: false,
    resultTitle: "",
    resultCopy: ""
  },

  choose(event) {
    if (this.data.answered) return;
    const selectedText = event.currentTarget.dataset.text;
    const selected = this.data.current.options.find((option) => option.text === selectedText);
    const isCorrect = Boolean(selected && selected.correct);
    this.setData({
      answered: true,
      selectedText,
      isCorrect,
      score: this.data.score + (isCorrect ? 1 : 0),
      feedback: isCorrect ? this.data.current.explain : `再想想：${this.data.current.explain}`
    });
  },

  nextQuestion() {
    const nextIndex = this.data.currentIndex + 1;
    if (nextIndex >= questions.length) {
      this.finish();
      return;
    }
    this.setData({
      currentIndex: nextIndex,
      current: questions[nextIndex],
      answered: false,
      selectedText: "",
      isCorrect: false,
      feedback: ""
    });
  },

  finish() {
    const score = this.data.score;
    const progress = wx.getStorageSync(app.globalData.progressKey) || {};
    const bestScore = Math.max(progress.bestScore || 0, score);
    wx.setStorageSync(app.globalData.progressKey, {
      ...progress,
      bestScore
    });

    this.setData({
      finished: true,
      resultTitle: score === questions.length ? "今日小棋手，满分！" : "闯关完成，再练更强",
      resultCopy: score === questions.length
        ? "你已经记住了交叉点、气和吃子的基础概念。"
        : "回到知识页读一读，再来一次很快就能满分。"
    });
  },

  restart() {
    this.setData({
      currentIndex: 0,
      current: questions[0],
      score: 0,
      answered: false,
      selectedText: "",
      isCorrect: false,
      feedback: "",
      finished: false,
      resultTitle: "",
      resultCopy: ""
    });
  }
});
