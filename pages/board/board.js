const size = 5;

const stones = {
  "1-1": "black",
  "1-2": "white",
  "2-1": "white",
  "2-3": "black",
  "3-2": "black",
  "3-3": "white"
};

Page({
  data: {
    cells: [],
    selectedKey: "1-1",
    libertyCount: 0,
    selectedText: "黑棋被点亮啦",
    hintText: "它旁边的绿色点，就是还没有被堵住的气。"
  },

  onLoad() {
    this.refreshBoard("1-1");
  },

  selectCell(event) {
    const { row, col } = event.currentTarget.dataset;
    const key = `${row}-${col}`;
    if (!stones[key]) {
      this.setData({
        selectedKey: "",
        libertyCount: 0,
        selectedText: "这是一个空交叉点",
        hintText: "真正下棋时，棋子就会落在这样的交叉点上。"
      });
      this.refreshBoard("");
      return;
    }
    this.refreshBoard(key);
  },

  refreshBoard(selectedKey) {
    const liberties = selectedKey ? this.findLiberties(selectedKey) : [];
    const libertyMap = liberties.reduce((map, point) => {
      map[point] = true;
      return map;
    }, {});
    const cells = [];

    for (let row = 0; row < size; row += 1) {
      for (let col = 0; col < size; col += 1) {
        const key = `${row}-${col}`;
        const stone = stones[key] || "";
        cells.push({
          key,
          row,
          col,
          stone,
          left: 10 + col * 20,
          top: 10 + row * 20,
          selected: key === selectedKey,
          liberty: Boolean(libertyMap[key]),
          label: stone ? `${stone === "black" ? "黑棋" : "白棋"}，${liberties.length}口气` : "空交叉点"
        });
      }
    }

    const selectedStone = stones[selectedKey];
    this.setData({
      cells,
      selectedKey,
      libertyCount: liberties.length,
      selectedText: selectedStone ? `${selectedStone === "black" ? "黑棋" : "白棋"}有 ${liberties.length} 口气` : this.data.selectedText,
      hintText: selectedStone ? this.getHint(liberties.length) : this.data.hintText
    });
  },

  findLiberties(key) {
    const [row, col] = key.split("-").map(Number);
    return [
      [row - 1, col],
      [row + 1, col],
      [row, col - 1],
      [row, col + 1]
    ]
      .filter(([nextRow, nextCol]) => nextRow >= 0 && nextRow < size && nextCol >= 0 && nextCol < size)
      .map(([nextRow, nextCol]) => `${nextRow}-${nextCol}`)
      .filter((pointKey) => !stones[pointKey]);
  },

  getHint(count) {
    if (count === 0) {
      return "没有气时，这颗棋子会被提走。";
    }
    if (count === 1) {
      return "只剩一口气了，要小心被吃掉。";
    }
    return "气越多，棋子越不容易被围住。";
  }
});
