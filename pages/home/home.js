const app = getApp();

Page({
  data: {
    learnedCount: 0,
    bestScore: 0
  },

  onShow() {
    const progress = wx.getStorageSync(app.globalData.progressKey) || {};
    this.setData({
      learnedCount: progress.learnedCount || 0,
      bestScore: progress.bestScore || 0
    });
  },

  goLessons() {
    wx.switchTab({ url: "/pages/lessons/lessons" });
  },

  goBoard() {
    wx.switchTab({ url: "/pages/board/board" });
  },

  goQuiz() {
    wx.switchTab({ url: "/pages/quiz/quiz" });
  }
});
