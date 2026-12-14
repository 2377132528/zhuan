"use strict";
const common_vendor = require("../common/vendor.js");
class Pos extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          row: { type: Number, optional: false },
          col: { type: Number, optional: false }
        };
      },
      name: "Pos"
    };
  }
  constructor(options, metadata = Pos.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.row = this.__props__.row;
    this.col = this.__props__.col;
    delete this.__props__;
  }
}
class LevelConfig extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          mode: { type: String, optional: false },
          level: { type: Number, optional: false },
          title: { type: String, optional: false },
          subtitle: { type: String, optional: false },
          rows: { type: Number, optional: false },
          cols: { type: Number, optional: false },
          typeCount: { type: Number, optional: false },
          emptyCount: { type: Number, optional: false }
        };
      },
      name: "LevelConfig"
    };
  }
  constructor(options, metadata = LevelConfig.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.mode = this.__props__.mode;
    this.level = this.__props__.level;
    this.title = this.__props__.title;
    this.subtitle = this.__props__.subtitle;
    this.rows = this.__props__.rows;
    this.cols = this.__props__.cols;
    this.typeCount = this.__props__.typeCount;
    this.emptyCount = this.__props__.emptyCount;
    delete this.__props__;
  }
}
class PushOffsetItem extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          row: { type: Number, optional: false },
          col: { type: Number, optional: false },
          deltaCells: { type: Number, optional: false }
        };
      },
      name: "PushOffsetItem"
    };
  }
  constructor(options, metadata = PushOffsetItem.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.row = this.__props__.row;
    this.col = this.__props__.col;
    this.deltaCells = this.__props__.deltaCells;
    delete this.__props__;
  }
}
class PushPlan extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          maxSteps: { type: Number, optional: false },
          dr: { type: Number, optional: false },
          dc: { type: Number, optional: false },
          rayPositions: { type: common_vendor.UTS.UTSType.withGenerics(Array, [Pos]), optional: false },
          tileIndices: { type: common_vendor.UTS.UTSType.withGenerics(Array, [Number]), optional: false }
        };
      },
      name: "PushPlan"
    };
  }
  constructor(options, metadata = PushPlan.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.maxSteps = this.__props__.maxSteps;
    this.dr = this.__props__.dr;
    this.dc = this.__props__.dc;
    this.rayPositions = this.__props__.rayPositions;
    this.tileIndices = this.__props__.tileIndices;
    delete this.__props__;
  }
}
class SlideResult extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          matched: { type: Boolean, optional: false },
          newGrid: { type: common_vendor.UTS.UTSType.withGenerics(Array, [common_vendor.UTS.UTSType.withGenerics(Array, [Number])]), optional: false },
          movedPos: { type: Pos, optional: false },
          partnerPos: { type: Pos, optional: true }
        };
      },
      name: "SlideResult"
    };
  }
  constructor(options, metadata = SlideResult.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.matched = this.__props__.matched;
    this.newGrid = this.__props__.newGrid;
    this.movedPos = this.__props__.movedPos;
    this.partnerPos = this.__props__.partnerPos;
    delete this.__props__;
  }
}
class HintMove extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          kind: { type: String, optional: false },
          from: { type: Pos, optional: false },
          to: { type: Pos, optional: false },
          dr: { type: Number, optional: false },
          dc: { type: Number, optional: false },
          steps: { type: Number, optional: false },
          desc: { type: String, optional: false }
        };
      },
      name: "HintMove"
    };
  }
  constructor(options, metadata = HintMove.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.kind = this.__props__.kind;
    this.from = this.__props__.from;
    this.to = this.__props__.to;
    this.dr = this.__props__.dr;
    this.dc = this.__props__.dc;
    this.steps = this.__props__.steps;
    this.desc = this.__props__.desc;
    delete this.__props__;
  }
}
class SeededRandom {
  constructor(seed) {
    this.seed = seed % 2147483647;
    if (this.seed <= 0) {
      this.seed += 2147483646;
    }
  }
  next() {
    this.seed = this.seed * 16807 % 2147483647;
    return (this.seed - 1) / 2147483646;
  }
  nextInt(max) {
    return Math.floor(this.next() * max);
  }
}
function getTodayDateStr() {
  const now = /* @__PURE__ */ new Date();
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = now.getDate();
  const mStr = m < 10 ? "0" + m.toString() : m.toString();
  const dStr = d < 10 ? "0" + d.toString() : d.toString();
  return `${y}-${mStr}-${dStr}`;
}
function getTodaySeed(stage) {
  const now = /* @__PURE__ */ new Date();
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = now.getDate();
  return (y * 1e4 + m * 100 + d) * 10 + stage;
}
function getLevelConfig(mode, level) {
  if (mode == "daily") {
    if (level <= 1) {
      return new LevelConfig({
        mode: "daily",
        level: 1,
        title: "每日搬砖 · 第 1 关",
        subtitle: "全铺满开局！点击或滑动相邻相同砖块开消~",
        rows: 6,
        cols: 6,
        typeCount: 6,
        emptyCount: 0
      });
    }
    return new LevelConfig({
      mode: "daily",
      level: 2,
      title: "每日搬砖 · 第 2 关",
      subtitle: "高能满盘挑战！卡关记得夸夸对象领免费道具",
      rows: 10,
      cols: 8,
      typeCount: 16,
      emptyCount: 0
    });
  }
  if (level == 1) {
    return new LevelConfig({
      mode: "free",
      level: 1,
      title: "第 1 关 · 盖第 1 层楼",
      subtitle: "全铺满开局！点击或滑动相邻相同砖块即可消除",
      rows: 6,
      cols: 6,
      typeCount: 6,
      emptyCount: 0
    });
  } else if (level == 2) {
    return new LevelConfig({
      mode: "free",
      level: 2,
      title: "第 2 关 · 盖第 2 层楼",
      subtitle: "消出空位后，整排推砖对齐即可触发连消！",
      rows: 8,
      cols: 6,
      typeCount: 8,
      emptyCount: 0
    });
  } else if (level == 3) {
    return new LevelConfig({
      mode: "free",
      level: 3,
      title: "第 3 关 · 盖第 3 层楼",
      subtitle: "棋盘扩大啦，通关升级更大户型房产证！",
      rows: 8,
      cols: 8,
      typeCount: 10,
      emptyCount: 0
    });
  } else if (level == 4) {
    return new LevelConfig({
      mode: "free",
      level: 4,
      title: "第 4 关 · 盖第 4 层楼",
      subtitle: "连消打击感拉满，向一线城市豪宅进发！",
      rows: 10,
      cols: 8,
      typeCount: 12,
      emptyCount: 0
    });
  } else {
    const typeCount = Math.min(16, 12 + Math.floor((level - 3) / 2));
    const rows = level >= 8 ? 11 : 10;
    return new LevelConfig({
      mode: "free",
      level,
      title: `第 ${level} 关 · 盖第 ${level} 层楼`,
      subtitle: "高难豪宅挑战！卡关记得夸夸对象领免费道具",
      rows,
      cols: 8,
      typeCount,
      emptyCount: 0
    });
  }
}
function cloneGrid(grid) {
  const res = [];
  for (let r = 0; r < grid.length; r++) {
    const row = [];
    for (let c = 0; c < grid[r].length; c++) {
      row.push(grid[r][c]);
    }
    res.push(row);
  }
  return res;
}
function countRemainingTiles(grid) {
  let count = 0;
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] > 0) {
        count++;
      }
    }
  }
  return count;
}
function canDirectMatch(grid, r1, c1, r2, c2) {
  if (r1 == r2 && c1 == c2) {
    return false;
  }
  const t1 = grid[r1][c1];
  const t2 = grid[r2][c2];
  if (t1 <= 0 || t1 != t2) {
    return false;
  }
  if (r1 == r2) {
    const minC = Math.min(c1, c2);
    const maxC = Math.max(c1, c2);
    for (let c = minC + 1; c < maxC; c++) {
      if (grid[r1][c] > 0) {
        return false;
      }
    }
    return true;
  }
  if (c1 == c2) {
    const minR = Math.min(r1, r2);
    const maxR = Math.max(r1, r2);
    for (let r = minR + 1; r < maxR; r++) {
      if (grid[r][c1] > 0) {
        return false;
      }
    }
    return true;
  }
  return false;
}
function findMatchForPosition(grid, r, c) {
  const rows = grid.length;
  if (rows == 0) {
    return null;
  }
  const cols = grid[0].length;
  const target = grid[r][c];
  if (target <= 0) {
    return null;
  }
  const dirs = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1]
  ];
  let bestPos = null;
  let bestDist = 9999;
  for (let d = 0; d < dirs.length; d++) {
    const dr = dirs[d][0];
    const dc = dirs[d][1];
    let nr = r + dr;
    let nc = c + dc;
    let dist = 1;
    while (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
      const val = grid[nr][nc];
      if (val > 0) {
        if (val == target && dist < bestDist) {
          bestDist = dist;
          bestPos = { row: nr, col: nc };
        }
        break;
      }
      nr += dr;
      nc += dc;
      dist++;
    }
  }
  return bestPos;
}
function buildPushPlan(grid, sr, sc, dr, dc) {
  const rows = grid.length;
  const cols = rows > 0 ? grid[0].length : 0;
  const rayPositions = [];
  const tileIndices = [];
  let r = sr;
  let c = sc;
  let idx = 0;
  while (r >= 0 && r < rows && c >= 0 && c < cols) {
    rayPositions.push(new Pos({ row: r, col: c }));
    if (grid[r][c] > 0) {
      tileIndices.push(idx);
    }
    r += dr;
    c += dc;
    idx++;
  }
  const maxSteps = rayPositions.length - tileIndices.length;
  return new PushPlan({
    maxSteps,
    dr,
    dc,
    rayPositions,
    tileIndices
  });
}
function computePushVisualOffsets(plan, offsetCells) {
  const items = [];
  if (plan.maxSteps <= 0 || plan.tileIndices.length == 0) {
    return items;
  }
  const clamped = Math.max(0, Math.min(plan.maxSteps, offsetCells));
  let prevTarget = clamped;
  for (let k = 0; k < plan.tileIndices.length; k++) {
    const origIdx = plan.tileIndices[k];
    const targetIdx = k == 0 ? clamped : Math.max(origIdx, prevTarget + 1);
    const delta = targetIdx - origIdx;
    if (delta > 1e-3) {
      const pos = plan.rayPositions[origIdx];
      items.push(new PushOffsetItem({
        row: pos.row,
        col: pos.col,
        deltaCells: delta
      }));
    }
    prevTarget = targetIdx;
  }
  return items;
}
function simulateSlideMove(grid, plan, steps) {
  const safeSteps = Math.max(0, Math.min(plan.maxSteps, steps));
  const newGrid = cloneGrid(grid);
  if (safeSteps <= 0 || plan.tileIndices.length == 0) {
    return new SlideResult({
      matched: false,
      newGrid,
      movedPos: plan.rayPositions.length > 0 ? plan.rayPositions[0] : new Pos({ row: 0, col: 0 }),
      partnerPos: null
    });
  }
  const tileTypes = [];
  for (let k = 0; k < plan.tileIndices.length; k++) {
    const pos = plan.rayPositions[plan.tileIndices[k]];
    tileTypes.push(grid[pos.row][pos.col]);
  }
  for (let i = 0; i < plan.rayPositions.length; i++) {
    const pos = plan.rayPositions[i];
    newGrid[pos.row][pos.col] = 0;
  }
  let prevTarget = safeSteps;
  for (let k = 0; k < plan.tileIndices.length; k++) {
    const origIdx = plan.tileIndices[k];
    const targetIdx = k == 0 ? safeSteps : Math.max(origIdx, prevTarget + 1);
    const dest = plan.rayPositions[targetIdx];
    newGrid[dest.row][dest.col] = tileTypes[k];
    prevTarget = targetIdx;
  }
  const movedPos = plan.rayPositions[safeSteps];
  const partnerPos = findMatchForPosition(newGrid, movedPos.row, movedPos.col);
  return new SlideResult({
    matched: partnerPos != null,
    newGrid,
    movedPos,
    partnerPos
  });
}
function getDirLabel(dr, dc) {
  if (dr == -1 && dc == 0)
    return "向上";
  if (dr == 1 && dc == 0)
    return "向下";
  if (dr == 0 && dc == -1)
    return "向左";
  return "向右";
}
function findAvailableMove(grid) {
  const rows = grid.length;
  if (rows == 0) {
    return null;
  }
  const cols = grid[0].length;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] <= 0) {
        continue;
      }
      const partner = findMatchForPosition(grid, r, c);
      if (partner != null) {
        return {
          kind: "direct",
          from: new Pos({ row: r, col: c }),
          to: partner,
          dr: 0,
          dc: 0,
          steps: 0,
          desc: "这两块可以直接点击消除哦！"
        };
      }
    }
  }
  const dirs = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1]
  ];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] <= 0) {
        continue;
      }
      for (let d = 0; d < dirs.length; d++) {
        const dr = dirs[d][0];
        const dc = dirs[d][1];
        const plan = buildPushPlan(grid, r, c, dr, dc);
        if (plan.maxSteps <= 0) {
          continue;
        }
        for (let s = 1; s <= plan.maxSteps; s++) {
          const sim = simulateSlideMove(grid, plan, s);
          if (sim.matched && sim.partnerPos != null) {
            return {
              kind: "slide",
              from: new Pos({ row: r, col: c }),
              to: sim.partnerPos,
              dr,
              dc,
              steps: s,
              desc: `按住高亮砖块${getDirLabel(dr, dc)}滑动 ${s} 格即可消除！`
            };
          }
        }
      }
    }
  }
  return null;
}
function findAnyPair(grid) {
  const rows = grid.length;
  if (rows == 0) {
    return [];
  }
  const cols = grid[0].length;
  const firstMap = /* @__PURE__ */ new Map();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const val = grid[r][c];
      if (val <= 0) {
        continue;
      }
      const existing = common_vendor.UTS.mapGet(firstMap, val);
      if (existing != null) {
        return [existing, new Pos({ row: r, col: c })];
      }
      firstMap.set(val, new Pos({ row: r, col: c }));
    }
  }
  return [];
}
function shuffleNumbers(arr, rng) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = rng.nextInt(i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
}
function findDirectMatchInDirection(grid, r, c, dr, dc) {
  const rows = grid.length;
  if (rows == 0)
    return null;
  const cols = grid[0].length;
  const target = grid[r][c];
  if (target <= 0)
    return null;
  let nr = r + dr;
  let nc = c + dc;
  while (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
    const val = grid[nr][nc];
    if (val > 0) {
      if (val == target) {
        return { row: nr, col: nc };
      }
      return null;
    }
    nr += dr;
    nc += dc;
  }
  return null;
}
function countAdjacentPairs(grid) {
  const rows = grid.length;
  const cols = rows > 0 ? grid[0].length : 0;
  let count = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const v = grid[r][c];
      if (v <= 0)
        continue;
      if (c + 1 < cols && grid[r][c + 1] == v)
        count++;
      if (r + 1 < rows && grid[r + 1][c] == v)
        count++;
    }
  }
  return count;
}
function generateBoard(config, seed) {
  const totalCells = config.rows * config.cols;
  let emptyCount = config.emptyCount;
  if ((totalCells - emptyCount) % 2 != 0) {
    emptyCount += 1;
  }
  const tileCount = totalCells - emptyCount;
  const pairCount = Math.floor(tileCount / 2);
  const minAdjPairs = config.rows <= 6 ? 3 : 5;
  for (let attempt = 0; attempt < 30; attempt++) {
    const rng = new SeededRandom(seed + attempt * 97);
    const pool_1 = [];
    for (let i = 0; i < pairCount; i++) {
      const typeId = i % config.typeCount + 1;
      pool_1.push(typeId);
      pool_1.push(typeId);
    }
    for (let e = 0; e < emptyCount; e++) {
      pool_1.push(0);
    }
    shuffleNumbers(pool_1, rng);
    const grid_1 = [];
    let idx_1 = 0;
    for (let r = 0; r < config.rows; r++) {
      const row = [];
      for (let c = 0; c < config.cols; c++) {
        row.push(pool_1[idx_1]);
        idx_1++;
      }
      grid_1.push(row);
    }
    if (countAdjacentPairs(grid_1) >= minAdjPairs) {
      return grid_1;
    }
  }
  const fallbackRng = new SeededRandom(seed + 999);
  const pool = [];
  for (let i = 0; i < pairCount; i++) {
    const typeId = i % config.typeCount + 1;
    pool.push(typeId);
    pool.push(typeId);
  }
  for (let e = 0; e < emptyCount; e++) {
    pool.push(0);
  }
  shuffleNumbers(pool, fallbackRng);
  const grid = [];
  let idx = 0;
  for (let r = 0; r < config.rows; r++) {
    const row = [];
    for (let c = 0; c < config.cols; c++) {
      row.push(pool[idx]);
      idx++;
    }
    grid.push(row);
  }
  const cr = Math.floor(config.rows / 2);
  const cc = Math.floor(config.cols / 2);
  const targetVal = grid[cr][cc];
  if (targetVal > 0 && cc + 1 < config.cols && grid[cr][cc + 1] != targetVal) {
    let foundR = -1;
    let foundC = -1;
    for (let r = 0; r < config.rows; r++) {
      for (let c = 0; c < config.cols; c++) {
        if ((r != cr || c != cc) && grid[r][c] == targetVal) {
          foundR = r;
          foundC = c;
          break;
        }
      }
      if (foundR >= 0)
        break;
    }
    if (foundR >= 0) {
      const tmp = grid[cr][cc + 1];
      grid[cr][cc + 1] = targetVal;
      grid[foundR][foundC] = tmp;
    }
  }
  return grid;
}
function shuffleRemainingTiles(grid) {
  const positions = [];
  const values = [];
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] > 0) {
        positions.push(new Pos({ row: r, col: c }));
        values.push(grid[r][c]);
      }
    }
  }
  if (values.length <= 2) {
    return cloneGrid(grid);
  }
  const baseSeed = Date.now() % 1e6;
  for (let attempt = 0; attempt < 25; attempt++) {
    const rng_1 = new SeededRandom(baseSeed + attempt * 131);
    const copyVals = [];
    for (let i = 0; i < values.length; i++) {
      copyVals.push(values[i]);
    }
    shuffleNumbers(copyVals, rng_1);
    const nextGrid_1 = cloneGrid(grid);
    for (let i = 0; i < positions.length; i++) {
      nextGrid_1[positions[i].row][positions[i].col] = copyVals[i];
    }
    if (findAvailableMove(nextGrid_1) != null) {
      return nextGrid_1;
    }
  }
  const nextGrid = cloneGrid(grid);
  const rng = new SeededRandom(baseSeed + 777);
  shuffleNumbers(values, rng);
  for (let i = 0; i < positions.length; i++) {
    nextGrid[positions[i].row][positions[i].col] = values[i];
  }
  return nextGrid;
}
exports.Pos = Pos;
exports.buildPushPlan = buildPushPlan;
exports.canDirectMatch = canDirectMatch;
exports.cloneGrid = cloneGrid;
exports.computePushVisualOffsets = computePushVisualOffsets;
exports.countRemainingTiles = countRemainingTiles;
exports.findAnyPair = findAnyPair;
exports.findAvailableMove = findAvailableMove;
exports.findDirectMatchInDirection = findDirectMatchInDirection;
exports.generateBoard = generateBoard;
exports.getLevelConfig = getLevelConfig;
exports.getTodayDateStr = getTodayDateStr;
exports.getTodaySeed = getTodaySeed;
exports.shuffleRemainingTiles = shuffleRemainingTiles;
exports.simulateSlideMove = simulateSlideMove;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/game-engine.js.map
