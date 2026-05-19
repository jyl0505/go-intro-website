const app = getApp();

const baseLessons = [
  {
    id: "board",
    badge: "棋盘",
    title: "棋子下在交叉点",
    copy: "围棋不是下在格子里，而是下在线和线碰面的交叉点上。",
    points: ["black"]
  },
  {
    id: "turn",
    badge: "轮流",
    title: "黑棋先走，白棋后走",
    copy: "两个人一人下一步。每次只能放一颗棋子，放下后一般不能移动。",
    points: ["black", "white"]
  },
  {
    id: "liberty",
    badge: "气",
    title: "棋子旁边的空点叫气",
    copy: "上下左右连着的空交叉点就是气。气越多，棋子越安全。",
    points: ["black", "liberty-a", "liberty-b", "liberty-c", "liberty-d"]
  },
  {
    id: "capture",
    badge: "吃子",
    title: "没有气的棋子会被提走",
    copy: "如果一颗棋子上下左右都被对方堵住，它就没有气，会离开棋盘。",
    points: ["black", "white", "liberty-a", "liberty-b", "liberty-c"]
  }
];

Page({
  data: {
    lessons: []
  },

  onShow() {
    this.syncLessons();
  },

  syncLessons() {
    const progress = wx.getStorageSync(app.globalData.progressKey) || {};
    const doneMap = progress.doneLessons || {};
    const lessons = baseLessons.map((lesson) => ({
      ...lesson,
      done: Boolean(doneMap[lesson.id])
    }));
    this.setData({ lessons });
  },

  toggleDone(event) {
    const id = event.currentTarget.dataset.id;
    const progress = wx.getStorageSync(app.globalData.progressKey) || {};
    const doneLessons = progress.doneLessons || {};
    doneLessons[id] = !doneLessons[id];
    const learnedCount = Object.keys(doneLessons).filter((key) => doneLessons[key]).length;
    wx.setStorageSync(app.globalData.progressKey, {
      ...progress,
      doneLessons,
      learnedCount
    });
    this.syncLessons();
  }
});
