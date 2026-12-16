/**
 * 周宝的砖了个砖 · 10×14 核心推砖消除引擎（1:1 移植自 game-engine.uts）
 */

class SeededRandom {
  constructor(seed) {
    this.seed = seed % 2147483647
    if (this.seed <= 0) this.seed += 2147483646
  }
  next() {
    this.seed = (this.seed * 16807) % 2147483647
    return (this.seed - 1) / 2147483646
  }
  nextInt(max) {
    return Math.floor(this.next() * max)
  }
}

function getTodaySeed(stage) {
  const now = new Date()
  const y = now.getFullYear()
  const m = now.getMonth() + 1
  const d = now.getDate()
  return y * 10000 + m * 100 + d + stage * 997
}

function getLevelConfig(mode, level) {
  if (mode === 'pk') {
    return {
      mode: 'pk',
      level: 1,
      title: '⚔️ 好友在线 1v1 PK',
      subtitle: '道具各限 2 次用完即止 · 先清屏获胜，输家挂 2 小时败将称号！',
      rows: 14,
      cols: 10,
      typeCount: 28,
      emptyCount: 0,
      timeLimitSec: 0,
      hardDisperse: true
    }
  }
  if (mode === 'daily') {
    if (level <= 1) {
      return {
        mode: 'daily',
        level: 1,
        title: '每日搬砖 · 第 1 关',
        subtitle: '热身关（不限时）· 单击直连吸附消，单击其余砖摇摆找同款',
        rows: 14,
        cols: 10,
        typeCount: 20,
        emptyCount: 0,
        timeLimitSec: 0,
        hardDisperse: false
      }
    }
    return {
      mode: 'daily',
      level: 2,
      title: '每日搬砖 · 魔鬼第 2 关',
      subtitle: '🔥 35种图案反扎堆 + 4分钟限时！卡关记得夸夸对象',
      rows: 14,
      cols: 10,
      typeCount: 35,
      emptyCount: 0,
      timeLimitSec: 240,
      hardDisperse: true
    }
  }
  if (level === 1) {
    return {
      mode: 'free',
      level: 1,
      title: '第 1 关 · 盖第 1 层楼',
      subtitle: '热身关（不限时）· 单击直连吸附消，单击其余砖摇摆找同款',
      rows: 14,
      cols: 10,
      typeCount: 20,
      emptyCount: 0,
      timeLimitSec: 0,
      hardDisperse: false
    }
  }
  const typeCount = Math.min(35, 24 + level * 2)
  const timeLimitSec = level === 2 ? 300 : (level === 3 ? 270 : 240)
  return {
    mode: 'free',
    level,
    title: `第 ${level} 关 · 盖第 ${level} 层楼`,
    subtitle: `🔥 ${typeCount}种高难反扎堆 · 限时 ${Math.floor(timeLimitSec / 60)} 分钟！`,
    rows: 14,
    cols: 10,
    typeCount,
    emptyCount: 0,
    timeLimitSec,
    hardDisperse: true
  }
}

function cloneGrid(grid) {
  return grid.map(row => row.slice())
}

function countRemainingTiles(grid) {
  let count = 0
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] > 0) count++
    }
  }
  return count
}

function canDirectMatch(grid, r1, c1, r2, c2) {
  if (r1 === r2 && c1 === c2) return false
  const t1 = grid[r1][c1]
  const t2 = grid[r2][c2]
  if (t1 <= 0 || t1 !== t2) return false
  if (r1 === r2) {
    const minC = Math.min(c1, c2)
    const maxC = Math.max(c1, c2)
    for (let c = minC + 1; c < maxC; c++) {
      if (grid[r1][c] > 0) return false
    }
    return true
  }
  if (c1 === c2) {
    const minR = Math.min(r1, r2)
    const maxR = Math.max(r1, r2)
    for (let r = minR + 1; r < maxR; r++) {
      if (grid[r][c1] > 0) return false
    }
    return true
  }
  return false
}

function findMatchForPosition(grid, r, c) {
  const rows = grid.length
  if (rows === 0) return null
  const cols = grid[0].length
  const target = grid[r][c]
  if (target <= 0) return null
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]]
  let bestPos = null
  let bestDist = 9999
  for (let d = 0; d < 4; d++) {
    const dr = dirs[d][0]
    const dc = dirs[d][1]
    let nr = r + dr
    let nc = c + dc
    let dist = 1
    while (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
      const val = grid[nr][nc]
      if (val > 0) {
        if (val === target && dist < bestDist) {
          bestDist = dist
          bestPos = { row: nr, col: nc }
        }
        break
      }
      nr += dr
      nc += dc
      dist++
    }
  }
  return bestPos
}

function buildPushPlan(grid, sr, sc, dr, dc) {
  const rows = grid.length
  const cols = rows > 0 ? grid[0].length : 0
  const rayPositions = []
  const tileIndices = []
  let r = sr
  let c = sc
  let idx = 0

  while (r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] > 0) {
    rayPositions.push({ row: r, col: c })
    tileIndices.push(idx)
    r += dr
    c += dc
    idx++
  }

  let maxSteps = 0
  while (r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] === 0) {
    rayPositions.push({ row: r, col: c })
    maxSteps++
    r += dr
    c += dc
    idx++
  }

  return { maxSteps, dr, dc, rayPositions, tileIndices }
}

function simulateSlideMove(grid, plan, steps) {
  const safeSteps = Math.max(0, Math.min(plan.maxSteps, steps))
  const newGrid = cloneGrid(grid)
  if (safeSteps <= 0 || plan.tileIndices.length === 0) {
    return {
      matched: false,
      newGrid,
      movedPos: plan.rayPositions.length > 0 ? plan.rayPositions[0] : { row: 0, col: 0 },
      partnerPos: null
    }
  }
  const tileTypes = plan.tileIndices.map(k => {
    const pos = plan.rayPositions[k]
    return grid[pos.row][pos.col]
  })
  for (let i = 0; i < plan.rayPositions.length; i++) {
    const pos = plan.rayPositions[i]
    newGrid[pos.row][pos.col] = 0
  }
  let prevTarget = safeSteps
  for (let k = 0; k < plan.tileIndices.length; k++) {
    const origIdx = plan.tileIndices[k]
    const targetIdx = k === 0 ? safeSteps : Math.max(origIdx, prevTarget + 1)
    const dest = plan.rayPositions[targetIdx]
    newGrid[dest.row][dest.col] = tileTypes[k]
    prevTarget = targetIdx
  }
  const movedPos = plan.rayPositions[safeSteps]
  const partnerPos = findMatchForPosition(newGrid, movedPos.row, movedPos.col)
  return {
    matched: partnerPos !== null,
    newGrid,
    movedPos,
    partnerPos
  }
}

function findDirectMatchInDirection(grid, r, c, dr, dc) {
  const rows = grid.length
  if (rows === 0) return null
  const cols = grid[0].length
  const target = grid[r][c]
  if (target <= 0) return null
  let nr = r + dr
  let nc = c + dc
  while (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
    const val = grid[nr][nc]
    if (val > 0) {
      return val === target ? { row: nr, col: nc } : null
    }
    nr += dr
    nc += dc
  }
  return null
}

function findAllDirectMatches(grid, r, c) {
  const res = []
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]]
  for (let d = 0; d < 4; d++) {
    const found = findDirectMatchInDirection(grid, r, c, dirs[d][0], dirs[d][1])
    if (found) res.push(found)
  }
  return res
}

function dirName(dr, dc) {
  if (dr < 0) return '向上'
  if (dr > 0) return '向下'
  if (dc < 0) return '向左'
  return '向右'
}

function findAvailableMove(grid) {
  const rows = grid.length
  if (rows === 0) return null
  const cols = grid[0].length

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] <= 0) continue
      const partner = findMatchForPosition(grid, r, c)
      if (partner) {
        return {
          kind: 'direct',
          from: { row: r, col: c },
          to: partner,
          dr: 0,
          dc: 0,
          steps: 0,
          desc: `第 ${r + 1} 行第 ${c + 1} 列与同排同款无遮挡直连，直接点击即可消除！`
        }
      }
    }
  }

  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]]
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] <= 0) continue
      for (let d = 0; d < 4; d++) {
        const plan = buildPushPlan(grid, r, c, dirs[d][0], dirs[d][1])
        if (plan.maxSteps <= 0) continue
        for (let s = 1; s <= plan.maxSteps; s++) {
          const sim = simulateSlideMove(grid, plan, s)
          if (sim.matched && sim.partnerPos) {
            return {
              kind: 'slide',
              from: { row: r, col: c },
              to: sim.partnerPos,
              dr: dirs[d][0],
              dc: dirs[d][1],
              steps: s,
              desc: `把第 ${r + 1} 行第 ${c + 1} 列${dirName(dirs[d][0], dirs[d][1])}推动 ${s} 格即可消除！`
            }
          }
        }
      }
    }
  }
  return null
}

function findAnyPair(grid) {
  const firstMap = new Map()
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      const val = grid[r][c]
      if (val <= 0) continue
      if (firstMap.has(val)) return [firstMap.get(val), { row: r, col: c }]
      firstMap.set(val, { row: r, col: c })
    }
  }
  return []
}

function shuffleNumbers(arr, rng) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = rng.nextInt(i + 1)
    const tmp = arr[i]
    arr[i] = arr[j]
    arr[j] = tmp
  }
}

function countAdjacentPairs(grid) {
  let count = 0
  const rows = grid.length
  const cols = rows > 0 ? grid[0].length : 0
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const v = grid[r][c]
      if (v <= 0) continue
      if (c + 1 < cols && grid[r][c + 1] === v) count++
      if (r + 1 < rows && grid[r + 1][c] === v) count++
    }
  }
  return count
}

function disperseAdjacentPairs(grid, targetMaxAdj, rng) {
  const rows = grid.length
  const cols = rows > 0 ? grid[0].length : 0
  let curAdj = countAdjacentPairs(grid)
  let swaps = 0
  for (let r = 0; r < rows && curAdj > targetMaxAdj && swaps < 36; r++) {
    for (let c = 0; c < cols && curAdj > targetMaxAdj && swaps < 36; c++) {
      const v = grid[r][c]
      if (v <= 0) continue
      const rightMatch = c + 1 < cols && grid[r][c + 1] === v
      const downMatch = r + 1 < rows && grid[r + 1][c] === v
      if (!rightMatch && !downMatch) continue
      for (let t = 0; t < 8; t++) {
        const rr = rng.nextInt(rows)
        const cc = rng.nextInt(cols)
        if (Math.abs(rr - r) + Math.abs(cc - c) < 4) continue
        const other = grid[rr][cc]
        if (other <= 0 || other === v) continue
        const vNearOther =
          (rr > 0 && grid[rr - 1][cc] === v) ||
          (rr + 1 < rows && grid[rr + 1][cc] === v) ||
          (cc > 0 && grid[rr][cc - 1] === v) ||
          (cc + 1 < cols && grid[rr][cc + 1] === v)
        const oNearHere =
          (r > 0 && grid[r - 1][c] === other) ||
          (r + 1 < rows && grid[r + 1][c] === other) ||
          (c > 0 && grid[r][c - 1] === other) ||
          (c + 1 < cols && grid[r][c + 1] === other)
        if (!vNearOther && !oNearHere) {
          grid[r][c] = other
          grid[rr][cc] = v
          swaps++
          curAdj--
          break
        }
      }
    }
  }
}

function generateBoard(config, seed) {
  const totalCells = config.rows * config.cols
  let emptyCount = config.emptyCount
  if ((totalCells - emptyCount) % 2 !== 0) emptyCount += 1
  const pairCount = Math.floor((totalCells - emptyCount) / 2)
  const rng = new SeededRandom(seed)
  const pool = []
  for (let i = 0; i < pairCount; i++) {
    const typeId = (i % config.typeCount) + 1
    pool.push(typeId, typeId)
  }
  for (let e = 0; e < emptyCount; e++) pool.push(0)
  shuffleNumbers(pool, rng)

  const grid = []
  let idx = 0
  for (let r = 0; r < config.rows; r++) {
    const row = []
    for (let c = 0; c < config.cols; c++) {
      row.push(pool[idx++])
    }
    grid.push(row)
  }
  if (config.hardDisperse) disperseAdjacentPairs(grid, 3, rng)

  if (countAdjacentPairs(grid) < 2) {
    const anchors = [
      [Math.floor(config.rows / 2), Math.floor(config.cols / 2)],
      [Math.floor(config.rows / 3), Math.floor(config.cols / 3)]
    ]
    for (let a = 0; a < anchors.length; a++) {
      const cr = anchors[a][0]
      const cc = anchors[a][1]
      const targetVal = grid[cr][cc]
      if (targetVal > 0 && cc + 1 < config.cols && grid[cr][cc + 1] !== targetVal) {
        let foundR = -1
        let foundC = -1
        for (let r = 0; r < config.rows && foundR < 0; r++) {
          for (let c = 0; c < config.cols; c++) {
            if ((r !== cr || c !== cc) && grid[r][c] === targetVal) {
              foundR = r
              foundC = c
              break
            }
          }
        }
        if (foundR >= 0) {
          const tmp = grid[cr][cc + 1]
          grid[cr][cc + 1] = targetVal
          grid[foundR][foundC] = tmp
        }
      }
    }
  }
  return grid
}

function shuffleRemainingTiles(grid, seed) {
  const positions = []
  const values = []
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] > 0) {
        positions.push({ row: r, col: c })
        values.push(grid[r][c])
      }
    }
  }
  if (values.length <= 2) return cloneGrid(grid)
  for (let attempt = 0; attempt < 25; attempt++) {
    const rng = new SeededRandom(seed + attempt * 131)
    const valsCopy = values.slice()
    shuffleNumbers(valsCopy, rng)
    const next = cloneGrid(grid)
    for (let i = 0; i < positions.length; i++) {
      next[positions[i].row][positions[i].col] = valsCopy[i]
    }
    if (findAvailableMove(next) !== null) return next
  }
  const fallback = cloneGrid(grid)
  const rng = new SeededRandom(seed + 777)
  shuffleNumbers(values, rng)
  for (let i = 0; i < positions.length; i++) {
    fallback[positions[i].row][positions[i].col] = values[i]
  }
  return fallback
}

module.exports = {
  getTodaySeed,
  getLevelConfig,
  cloneGrid,
  countRemainingTiles,
  canDirectMatch,
  findMatchForPosition,
  buildPushPlan,
  simulateSlideMove,
  findDirectMatchInDirection,
  findAllDirectMatches,
  findAvailableMove,
  findAnyPair,
  generateBoard,
  shuffleRemainingTiles
}
