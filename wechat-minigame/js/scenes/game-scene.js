/**
 * 60/120fps 原生 Canvas 2D 10×14 推砖消除主场景（1:1 复刻全部玩法与动效）
 */
const engine = require('../engine.js')
const {
  loadCollectionState,
  getActiveBoardBricks,
  getWallpaperById,
  claimNewRecordReward,
  replaceBrickSlot
} = require('../collection.js')
const {
  DEFAULT_VICTORY_MESSAGES,
  COMBO_TEXTS,
  getPropDisplayName,
  validatePraise
} = require('../praise.js')
const { getPropertyDeedForLevel } = require('../real-estate.js')
const storage = require('../storage.js')
const sound = require('../sound.js')
const pkClient = require('../pk-client.js')
const { getBrickImage, preloadBricks } = require('../assets.js')
const {
  roundRectPath,
  drawCartoonBox,
  drawPill,
  drawTextCenter,
  measureWrappedTextHeight,
  drawWrappedText,
  HitRegionManager,
  openNativeKeyboard
} = require('../ui/draw-utils.js')

class GameScene {
  constructor(app) {
    this.app = app
    this.hits = new HitRegionManager()
    this.time = 0

    // 关卡与棋盘状态
    this.mode = 'free'
    this.level = 1
    this.levelConfig = engine.getLevelConfig('free', 1)
    this.grid = []
    this.undoStack = []
    this.steps = 0
    this.elapsedSec = 0
    this.extraTimeSec = 0
    this.timerAcc = 0
    this.isCleared = false

    // 外观
    this.collection = loadCollectionState()
    this.boardBricks = getActiveBoardBricks(this.collection)
    this.wallpaper = getWallpaperById(this.collection.activeWallpaperId)

    // 布局参数
    this.cellStep = 34
    this.tileGap = 2
    this.tileSize = 32
    this.boardW = 342
    this.boardH = 478
    this.boardX = 10
    this.boardY = 140

    // 开场加载 & 中心水波纹
    this.loadingTimer = 0
    this.rippleTime = 99
    this.isRippling = false

    // 拖拽状态
    this.dragging = false
    this.dragSr = -1
    this.dragSc = -1
    this.dragStartX = 0
    this.dragStartY = 0
    this.dragLastDx = 0
    this.dragLastDy = 0
    this.dragLocked = false
    this.activePlan = null
    this.dragPx = 0
    this.dragOffsetCells = 0
    this.dragMinR = -1
    this.dragMaxR = -1
    this.dragMinC = -1
    this.dragMaxC = -1

    // 线性吸附碰撞动画（纯 60/120fps 插值）
    this.snap = null // { sr, sc, pr, pc, dr, dc, distPx, dur, elapsed, preUndo, typeId, cellDist }

    // 选中 / 多选聚光灯 / 摇摆 / 提示
    this.selectedPos = null
    this.choiceTargets = []
    this.wobbleTypeId = 0
    this.wobbleTimer = 0
    this.hintMove = null
    this.hintBanner = ''

    // 连击 / 粒子碎裂 / 冲击波 / 浮字 / 晃屏
    this.comboCount = 0
    this.lastMatchAt = 0
    this.comboBanner = ''
    this.comboTimer = 0
    this.rings = []
    this.shards = []
    this.floats = []
    this.shakeTimer = 0
    this.shakeAmp = 0

    // 沉浸式清屏消消模式（Zen Mode）
    this.zenMode = false
    this.zenT = 0
    this.zenWaveAge = 99
    this.zenWaveOpening = true

    // 道具与弹窗
    this.propsInv = storage.loadProps()
    this.modal = '' // '' | 'praise' | 'timeout' | 'victory' | 'pkResult' | 'pkAbort'
    this.pendingPropKey = ''
    this.praiseDraft = ''
    this.praiseError = ''
    this.earnedDeed = null
    this.recordReward = null
    this.rewardBrickEquipped = false
    this.confetti = []
    this.victoryNote = DEFAULT_VICTORY_MESSAGES[0]

    // PK 状态
    this.pkRoomCode = ''
    this.pkOppName = '好友'
    this.pkOppProgress = 0
    this.pkPollAcc = 0
    this.pkWinnerName = ''
    this.pkDidIWin = false
    this.pkAbortReason = ''
    this.pkLeaveSent = false
  }

  onEnter(params) {
    const p = params || {}
    this.collection = loadCollectionState()
    this.boardBricks = getActiveBoardBricks(this.collection)
    this.wallpaper = getWallpaperById(this.collection.activeWallpaperId)
    preloadBricks(this.boardBricks)

    this.myUserId = storage.getOrCreateUserId()
    this.playerNick = storage.getDisplayNickname()
    this.partnerName = storage.getPartnerName()

    if (p.resume) {
      const saved = storage.loadGameProgress()
      if (saved && saved.grid && saved.grid.length === 14) {
        this.setupFromSaved(saved)
        return
      }
    }

    this.pkRoomCode = p.roomCode || ''
    this.pkOppName = p.oppName || '好友'
    this.initLevel(p.mode || 'free', p.level || 1, p.seed || 0, true)
  }

  onLeave() {
    if (this.mode === 'pk' && !this.isCleared && !this.pkLeaveSent && this.pkRoomCode) {
      this.pkLeaveSent = true
      pkClient.leavePkRoom({ roomCode: this.pkRoomCode, userId: this.myUserId }).catch(() => {})
    } else if (this.mode !== 'pk' && !this.isCleared) {
      this.persistProgress()
    }
  }

  computeMetrics() {
    const { width: W, height: H, topSafe } = this.app
    const extraPk = this.mode === 'pk' ? 46 : 0
    const topHudH = topSafe + 122 + extraPk
    const botPropsH = 96
    const availW = W - 14
    const availH = H - topHudH - botPropsH
    const maxW = Math.floor((availW - this.tileGap) / this.levelConfig.cols)
    const maxH = Math.floor((availH - this.tileGap) / this.levelConfig.rows)
    this.cellStep = Math.max(24, Math.min(maxW, maxH, 44))
    this.tileSize = Math.max(22, this.cellStep - this.tileGap)
    this.boardW = this.levelConfig.cols * this.cellStep + this.tileGap
    this.boardH = this.levelConfig.rows * this.cellStep + this.tileGap
    this.boardX = Math.floor((W - this.boardW) / 2)
    this.boardY = Math.floor(topHudH + (availH - this.boardH) / 2)
  }

  initLevel(mode, level, customSeed, useLoading) {
    this.mode = mode
    this.level = level
    this.levelConfig = engine.getLevelConfig(mode, level)
    this.computeMetrics()
    const seed = customSeed > 0
      ? customSeed
      : (mode === 'daily' ? engine.getTodaySeed(level) : level * 7919 + 1314)
    this.grid = engine.generateBoard(this.levelConfig, seed)
    this.resetCommonState(0, useLoading)
  }

  setupFromSaved(saved) {
    this.mode = saved.mode
    this.level = saved.level
    this.levelConfig = engine.getLevelConfig(saved.mode, saved.level)
    this.computeMetrics()
    this.grid = saved.grid
    this.steps = saved.steps || 0
    this.resetCommonState(saved.elapsedSec || 0, true)
  }

  resetCommonState(initialSec, useLoading) {
    this.undoStack = []
    this.selectedPos = null
    this.choiceTargets = []
    this.hintMove = null
    this.hintBanner = ''
    this.wobbleTypeId = 0
    this.wobbleTimer = 0
    this.snap = null
    this.resetDrag()
    this.elapsedSec = initialSec
    this.extraTimeSec = 0
    this.timerAcc = 0
    this.isCleared = false
    this.comboCount = 0
    this.comboBanner = ''
    this.rings = []
    this.shards = []
    this.floats = []
    this.modal = ''
    this.zenMode = false
    this.zenT = 0
    this.zenWaveAge = 99
    this.pkOppProgress = 0
    this.pkLeaveSent = false

    if (this.mode === 'pk') {
      this.propsInv = { undo: 2, hint: 2, shuffle: 2, eliminate: 2 }
    } else {
      this.propsInv = storage.loadProps()
    }

    if (useLoading) {
      this.loadingTimer = 0.72
      this.isRippling = false
    } else {
      this.loadingTimer = 0
      this.startRippleIntro()
    }
  }

  startRippleIntro() {
    this.isRippling = true
    this.rippleTime = 0
    sound.playSfx('prop')
  }

  resetDrag() {
    this.dragging = false
    this.dragSr = -1
    this.dragSc = -1
    this.dragLastDx = 0
    this.dragLastDy = 0
    this.dragLocked = false
    this.activePlan = null
    this.dragPx = 0
    this.dragOffsetCells = 0
    this.dragMinR = -1
    this.dragMaxR = -1
    this.dragMinC = -1
    this.dragMaxC = -1
  }

  persistProgress() {
    if (this.mode === 'pk') return
    if (this.isCleared || engine.countRemainingTiles(this.grid) === 0) {
      storage.clearGameProgress()
      return
    }
    storage.saveGameProgress({
      mode: this.mode,
      level: this.level,
      grid: this.grid,
      steps: this.steps,
      elapsedSec: Math.floor(this.elapsedSec),
      savedAt: Date.now()
    })
  }

  getMyPkProgress() {
    const total = this.levelConfig.rows * this.levelConfig.cols
    const left = engine.countRemainingTiles(this.grid)
    return Math.max(0, Math.min(100, Math.round(((total - left) / total) * 100)))
  }

  update(dt) {
    this.time += dt

    if (this.loadingTimer > 0) {
      this.loadingTimer -= dt
      if (this.loadingTimer <= 0) {
        this.loadingTimer = 0
        this.startRippleIntro()
      }
      return
    }

    if (this.isRippling) {
      this.rippleTime += dt
      if (this.rippleTime >= 1.15) this.isRippling = false
    }

    // 关卡计时 & 倒计时检测
    if (!this.isCleared && !this.modal) {
      this.timerAcc += dt
      if (this.timerAcc >= 1) {
        this.timerAcc -= 1
        this.elapsedSec += 1
        if (sound.isCountdownEnabled() && this.levelConfig.timeLimitSec > 0) {
          const left = this.levelConfig.timeLimitSec + this.extraTimeSec - this.elapsedSec
          if (left <= 0) {
            this.modal = 'timeout'
            sound.playSfx('bounce')
          }
        }
      }
    }

    // PK 轮询同步
    if (this.mode === 'pk' && !this.isCleared && !this.modal && this.pkRoomCode) {
      this.pkPollAcc += dt
      if (this.pkPollAcc >= 1.2) {
        this.pkPollAcc = 0
        this.pollPkRoom()
      }
    }

    // 摇摆提示倒计时
    if (this.wobbleTimer > 0) {
      this.wobbleTimer -= dt
      if (this.wobbleTimer <= 0) {
        this.wobbleTimer = 0
        this.wobbleTypeId = 0
      }
    }

    // 连击横幅倒计时
    if (this.comboTimer > 0) {
      this.comboTimer -= dt
      if (this.comboTimer <= 0) this.comboBanner = ''
    }

    // 晃屏倒计时
    if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt)

    // 沉浸式清屏模式平滑过渡（60/120fps 缓动 + 极光光波）
    const zenTarget = this.zenMode ? 1 : 0
    if (Math.abs(this.zenT - zenTarget) > 0.002) {
      this.zenT += (zenTarget - this.zenT) * Math.min(1, dt * 11)
    } else {
      this.zenT = zenTarget
    }
    if (this.zenWaveAge < 0.6) {
      this.zenWaveAge += dt
    }

    // 线性吸附碰撞动画更新（满帧丝滑）
    if (this.snap) {
      this.snap.elapsed += dt
      if (this.snap.elapsed >= this.snap.dur) {
        const s = this.snap
        this.snap = null
        this.finalizeSnapEliminate(s)
      }
    }

    // 更新粒子碎片、冲击波、浮字
    for (let i = this.rings.length - 1; i >= 0; i--) {
      this.rings[i].age += dt
      if (this.rings[i].age >= 0.36) this.rings.splice(i, 1)
    }
    for (let i = this.shards.length - 1; i >= 0; i--) {
      const p = this.shards[i]
      p.age += dt
      p.vy += 980 * dt // 重力下坠
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.rot += p.vrot * dt
      if (p.age >= 0.48) this.shards.splice(i, 1)
    }
    for (let i = this.floats.length - 1; i >= 0; i--) {
      const f = this.floats[i]
      f.age += dt
      f.y -= 62 * dt
      if (f.age >= 0.48) this.floats.splice(i, 1)
    }

    // 破纪录礼盒彩带粒子更新
    if (this.modal === 'recordReward' && this.confetti.length > 0) {
      const { width: W, height: H } = this.app
      for (let i = 0; i < this.confetti.length; i++) {
        const cf = this.confetti[i]
        cf.x += cf.vx * dt + Math.sin(this.time * 3 + cf.phase) * 18 * dt
        cf.y += cf.vy * dt
        cf.rot += cf.vrot * dt
        if (cf.y > H + 20) {
          cf.y = -12
          cf.x = Math.random() * W
        }
      }
    }
  }

  startLinearSnap(sr, sc, partner, preUndoSaved) {
    const typeId = this.grid[sr][sc]
    if (typeId <= 0 || this.grid[partner.row][partner.col] !== typeId) return
    this.wobbleTypeId = 0
    this.wobbleTimer = 0
    this.selectedPos = null
    this.choiceTargets = []

    const dr = partner.row > sr ? 1 : (partner.row < sr ? -1 : 0)
    const dc = partner.col > sc ? 1 : (partner.col < sc ? -1 : 0)
    const cellDist = Math.abs(partner.row - sr) + Math.abs(partner.col - sc)
    const distPx = cellDist <= 1 ? this.cellStep * 0.85 : (cellDist - 0.05) * this.cellStep
    const dur = cellDist <= 1 ? 0.065 : (cellDist === 2 ? 0.09 : (cellDist === 3 ? 0.115 : 0.14))

    this.snap = {
      sr, sc,
      pr: partner.row, pc: partner.col,
      dr, dc,
      distPx,
      dur,
      elapsed: 0,
      preUndo: preUndoSaved,
      typeId,
      cellDist
    }
  }

  finalizeSnapEliminate(s) {
    if (this.grid[s.sr][s.sc] !== s.typeId || this.grid[s.pr][s.pc] !== s.typeId) return
    if (!s.preUndo) this.pushUndo()
    const next = engine.cloneGrid(this.grid)
    next[s.sr][s.sc] = 0
    next[s.pr][s.pc] = 0
    this.grid = next
    this.steps += 1
    const impactPos = s.cellDist > 1
      ? { row: s.pr - s.dr, col: s.pc - s.dc }
      : { row: s.sr, col: s.sc }
    this.triggerMatchFx(impactPos, { row: s.pr, col: s.pc }, s.typeId)
    this.checkPostMove()
  }

  pushUndo() {
    this.undoStack.push(engine.cloneGrid(this.grid))
    if (this.undoStack.length > 30) this.undoStack.shift()
  }

  triggerMatchFx(p1, p2, typeId) {
    storage.addEliminatedBricks(2)
    sound.triggerHaptic()

    const now = Date.now()
    this.comboCount = (now - this.lastMatchAt <= 4200) ? (this.comboCount + 1) : 1
    this.lastMatchAt = now
    sound.playSfx(this.comboCount >= 2 ? 'combo' : 'match')

    if (sound.isScreenShakeEnabled()) {
      this.shakeTimer = this.comboCount >= 2 ? 0.16 : 0.11
      this.shakeAmp = this.comboCount >= 2 ? 4.5 : 2.8
    }

    const brick = this.boardBricks[(typeId - 1) % this.boardBricks.length]
    const pts = [p1, p2]
    for (let i = 0; i < pts.length; i++) {
      const cx = this.boardX + pts[i].col * this.cellStep + this.tileGap + this.tileSize / 2
      const cy = this.boardY + pts[i].row * this.cellStep + this.tileGap + this.tileSize / 2
      this.rings.push({ x: cx, y: cy, color: this.comboCount >= 2 ? '#FFD166' : '#FF4D6D', age: 0 })
      // 砖块碎裂 6 块实体重力碎片
      for (let k = 0; k < 6; k++) {
        const ang = (Math.PI * 2 * k) / 6 + (Math.random() - 0.5) * 0.4
        const spd = 70 + Math.random() * 110
        this.shards.push({
          x: cx + (Math.random() - 0.5) * 12,
          y: cy + (Math.random() - 0.5) * 12,
          vx: Math.cos(ang) * spd,
          vy: -130 - Math.random() * 120,
          size: 7 + Math.random() * 5,
          rot: Math.random() * 3.14,
          vrot: (Math.random() - 0.5) * 14,
          color: k === 5 ? '#FFD166' : brick.bg,
          border: k === 5 ? '#FF2E63' : '#1A1A1A',
          age: 0
        })
      }
    }

    const mx = this.boardX + ((p1.col + p2.col) / 2) * this.cellStep + this.tileSize / 2
    const my = this.boardY + ((p1.row + p2.row) / 2) * this.cellStep
    this.floats.push({
      x: mx,
      y: my,
      text: this.comboCount >= 2 ? `💥 ${this.comboCount}连击!` : 'NICE!',
      age: 0
    })

    if (this.comboCount >= 2) {
      const idx = Math.min(COMBO_TEXTS.length - 1, this.comboCount - 2)
      this.comboBanner = `🔥 ${this.comboCount} 连击 · ${COMBO_TEXTS[idx]}`
      this.comboTimer = 1.8
    }
  }

  checkPostMove() {
    this.hintMove = null
    this.hintBanner = ''
    this.selectedPos = null
    this.choiceTargets = []

    const left = engine.countRemainingTiles(this.grid)
    if (this.mode === 'pk') this.pushPkProgressNow()

    if (left === 0) {
      this.isCleared = true
      if (this.mode === 'pk') return
      storage.clearGameProgress()
      sound.playSfx('win')
      const deed = storage.saveClearRecord(this.mode, this.level, this.steps, Math.floor(this.elapsedSec))
      this.earnedDeed = deed
      this.recordReward = claimNewRecordReward(deed.level)
      this.rewardBrickEquipped = false
      this.victoryNote = DEFAULT_VICTORY_MESSAGES[Math.floor(Math.random() * DEFAULT_VICTORY_MESSAGES.length)]
      if (this.recordReward && this.recordReward.isNewRecord) {
        if (this.recordReward.unlockedBrick) preloadBricks([this.recordReward.unlockedBrick])
        this.spawnRewardConfetti()
        this.modal = 'recordReward'
      } else {
        this.modal = 'victory'
      }
      return
    }

    this.persistProgress()

    if (!engine.findAvailableMove(this.grid)) {
      wx.showToast({ title: '陷入死局啦，快用【洗牌】或【消一对】破局！', icon: 'none', duration: 2200 })
    }
  }

  // ---------- 触摸交互（直接 Canvas 坐标，0 延迟满帧跟手！） ----------

  toggleZenMode() {
    this.zenMode = !this.zenMode
    this.zenWaveAge = 0
    this.zenWaveOpening = this.zenMode
    sound.playSfx('prop')
    sound.triggerHaptic()
  }

  getBoardTransform() {
    const { width: W, height: H, topSafe } = this.app
    const baseCy = this.boardY + this.boardH / 2
    const zenCy = topSafe + 48 + (H - (topSafe + 48) - 20) / 2
    const maxScale = Math.min(1.06, (W - 14) / (this.boardW + 10))
    const scale = 1 + (maxScale - 1) * this.zenT
    const cy = baseCy + (zenCy - baseCy) * this.zenT
    return { scale, baseCy, cy, cx: W / 2 }
  }

  onTouchStart(x, y) {
    if (this.loadingTimer > 0) return
    if (this.modal) {
      this.hits.dispatchTap(x, y)
      return
    }
    // 沉浸模式顶部微型浮标优先响应
    if (this.zenMode && y < this.app.topSafe + 48) {
      this.hits.dispatchTap(x, y)
      return
    }
    const bt = this.getBoardTransform()
    const lx = (x - bt.cx) / bt.scale + bt.cx
    const ly = (y - bt.cy) / bt.scale + bt.baseCy

    // 优先判断棋盘外按钮（顶部返回/静音/重开/沉浸、底部道具栏）
    if (lx < this.boardX || lx > this.boardX + this.boardW || ly < this.boardY || ly > this.boardY + this.boardH) {
      this.hits.dispatchTap(x, y)
      return
    }
    if (this.isCleared || this.snap) return

    const c = Math.floor((lx - this.boardX - this.tileGap * 0.5) / this.cellStep)
    const r = Math.floor((ly - this.boardY - this.tileGap * 0.5) / this.cellStep)
    if (r < 0 || r >= this.levelConfig.rows || c < 0 || c >= this.levelConfig.cols) return
    if (this.grid[r][c] <= 0) return

    this.dragging = true
    this.dragSr = r
    this.dragSc = c
    this.dragStartX = x
    this.dragStartY = y
    this.dragLastDx = 0
    this.dragLastDy = 0
    this.dragLocked = false
    this.activePlan = null
    this.dragPx = 0
    this.dragOffsetCells = 0
  }

  onTouchMove(x, y) {
    if (!this.dragging) return
    const dx = x - this.dragStartX
    const dy = y - this.dragStartY
    this.dragLastDx = dx
    this.dragLastDy = dy
    const absX = Math.abs(dx)
    const absY = Math.abs(dy)

    if (!this.dragLocked) {
      if (absX < 7 && absY < 7) return
      const dr = absX >= absY ? 0 : (dy > 0 ? 1 : -1)
      const dc = absX >= absY ? (dx > 0 ? 1 : -1) : 0
      this.dragLocked = true
      this.choiceTargets = []
      const plan = engine.buildPushPlan(this.grid, this.dragSr, this.dragSc, dr, dc)
      this.activePlan = plan
      if (plan.tileIndices.length > 0) {
        const first = plan.rayPositions[0]
        const last = plan.rayPositions[plan.tileIndices[plan.tileIndices.length - 1]]
        this.dragMinR = Math.min(first.row, last.row)
        this.dragMaxR = Math.max(first.row, last.row)
        this.dragMinC = Math.min(first.col, last.col)
        this.dragMaxC = Math.max(first.col, last.col)
      }
    }

    const plan = this.activePlan
    if (!plan) return
    const rawPx = plan.dr !== 0 ? (dy * plan.dr) : (dx * plan.dc)

    if (plan.maxSteps <= 0) {
      this.dragOffsetCells = 0
      const direct = engine.findDirectMatchInDirection(this.grid, this.dragSr, this.dragSc, plan.dr, plan.dc)
      if (direct) {
        this.dragMinR = this.dragMaxR = this.dragSr
        this.dragMinC = this.dragMaxC = this.dragSc
        this.dragPx = Math.min(8, Math.max(0, rawPx * 0.35))
      } else {
        this.dragPx = 0
      }
      return
    }

    const maxPx = plan.maxSteps * this.cellStep
    const clamped = Math.max(0, Math.min(maxPx, rawPx))
    this.dragPx = clamped
    this.dragOffsetCells = clamped / this.cellStep
  }

  onTouchEnd() {
    if (!this.dragging) return
    const sr = this.dragSr
    const sc = this.dragSc
    const locked = this.dragLocked
    const plan = this.activePlan
    const offset = this.dragOffsetCells
    const swipePx = plan ? (plan.dr !== 0 ? (this.dragLastDy * plan.dr) : (this.dragLastDx * plan.dc)) : 0
    this.resetDrag()

    if (!locked) {
      this.handleTapTile(sr, sc)
      return
    }
    if (!plan) return

    const moveSteps = Math.round(offset)
    // 情况 1：滑动落位后（如 12 滑到 2 后与 5 无阻挡），先落位再线性吸附撞向 5！
    if (plan.maxSteps > 0 && moveSteps >= 1) {
      const sim = engine.simulateSlideMove(this.grid, plan, moveSteps)
      if (sim.matched && sim.partnerPos) {
        this.pushUndo()
        this.grid = sim.newGrid
        this.startLinearSnap(sim.movedPos.row, sim.movedPos.col, sim.partnerPos, true)
        return
      }
    }

    // 情况 2：紧贴或直连无遮挡滑动，直接线性吸附相撞！
    if (swipePx >= 12) {
      const direct = engine.findDirectMatchInDirection(this.grid, sr, sc, plan.dr, plan.dc)
      if (direct) {
        this.startLinearSnap(sr, sc, direct, false)
        return
      }
    }

    if (moveSteps >= 1) sound.playSfx('bounce')
  }

  onTouchCancel() {
    if (this.dragging && this.dragLocked) this.onTouchEnd()
    else this.resetDrag()
  }

  handleTapTile(r, c) {
    if (r < 0 || c < 0 || this.grid[r][c] <= 0) return
    const clickedType = this.grid[r][c]
    const sel = this.selectedPos

    // 再次点击自己取消多选聚光灯
    if (sel && sel.row === r && sel.col === c && this.choiceTargets.length > 0) {
      this.choiceTargets = []
      this.selectedPos = null
      this.hintBanner = ''
      sound.playSfx('tap')
      return
    }

    // 已选中另一块且直连无遮挡 -> 线性吸附相撞消除
    if (sel && (sel.row !== r || sel.col !== c) && engine.canDirectMatch(this.grid, sel.row, sel.col, r, c)) {
      this.choiceTargets = []
      this.startLinearSnap(r, c, sel, false)
      return
    }

    // 检查上下左右 4 个方向无遮挡直连同款
    const directMatches = engine.findAllDirectMatches(this.grid, r, c)
    if (directMatches.length === 1) {
      this.choiceTargets = []
      this.startLinearSnap(r, c, directMatches[0], false)
      return
    }

    if (directMatches.length >= 2) {
      // 多可消同款自选聚光灯（只高亮可直接消除的，不误导远处砖块）
      this.wobbleTypeId = 0
      this.wobbleTimer = 0
      this.hintMove = null
      this.selectedPos = { row: r, col: c }
      this.choiceTargets = directMatches
      this.hintBanner = `✨ 有 ${directMatches.length} 个可直接消除的同款，点高亮砖块选择消除哪一个！`
      sound.triggerHaptic()
      sound.playSfx('tap')
      return
    }

    // 无直连可消 -> 单击选中 + 全盘同款摇摆提示
    this.choiceTargets = []
    this.selectedPos = { row: r, col: c }
    this.wobbleTypeId = clickedType
    this.wobbleTimer = 0.48
    const brick = this.boardBricks[(clickedType - 1) % this.boardBricks.length]
    this.hintBanner = `👀 已摇摆高亮全盘【${brick.name}】！`
    sound.triggerHaptic()
    sound.playSfx('tap')
  }

  // ---------- 道具系统 ----------

  onPropTap(key) {
    if (this.isCleared || this.snap) return
    if (key === 'undo' && this.undoStack.length === 0) {
      wx.showToast({ title: '还没有可撤回的步骤哦', icon: 'none' })
      return
    }
    const cnt = this.propsInv[key] || 0
    if (cnt > 0) {
      this.executeProp(key)
      return
    }
    if (this.mode === 'pk') {
      wx.showToast({ title: 'PK 模式道具限用 2 次，已用完！', icon: 'none' })
      return
    }
    this.pendingPropKey = key
    this.praiseDraft = ''
    this.praiseError = ''
    this.modal = 'praise'
  }

  changeProp(key, delta) {
    this.propsInv[key] = Math.max(0, (this.propsInv[key] || 0) + delta)
    if (this.mode !== 'pk') storage.saveProps(this.propsInv)
  }

  executeProp(key) {
    if (key === 'undo') {
      const prev = this.undoStack.pop()
      if (!prev) return
      sound.playSfx('prop')
      this.changeProp('undo', -1)
      this.grid = prev
      this.selectedPos = null
      this.choiceTargets = []
      this.hintMove = null
      this.hintBanner = ''
      this.persistProgress()
      return
    }
    if (key === 'hint') {
      const move = engine.findAvailableMove(this.grid)
      if (!move) {
        wx.showToast({ title: '当前无可行解，请使用【洗牌】！', icon: 'none' })
        return
      }
      sound.triggerHaptic()
      sound.playSfx('prop')
      this.changeProp('hint', -1)
      this.selectedPos = null
      this.choiceTargets = []
      this.hintMove = move
      this.hintBanner = move.desc
      return
    }
    if (key === 'shuffle') {
      sound.playSfx('prop')
      this.changeProp('shuffle', -1)
      this.pushUndo()
      this.grid = engine.shuffleRemainingTiles(this.grid, Date.now() % 100000)
      this.selectedPos = null
      this.choiceTargets = []
      this.hintMove = null
      this.hintBanner = '🔀 已为你重新洗牌！'
      this.persistProgress()
      return
    }
    if (key === 'eliminate') {
      const pair = engine.findAnyPair(this.grid)
      if (pair.length < 2) return
      this.changeProp('eliminate', -1)
      this.pushUndo()
      const typeId = this.grid[pair[0].row][pair[0].col]
      const next = engine.cloneGrid(this.grid)
      next[pair[0].row][pair[0].col] = 0
      next[pair[1].row][pair[1].col] = 0
      this.grid = next
      this.steps += 1
      this.triggerMatchFx(pair[0], pair[1], typeId)
      this.checkPostMove()
    }
  }

  submitPraise() {
    const check = validatePraise(this.praiseDraft, storage.getLastPraiseText(), this.partnerName)
    if (!check.passed) {
      sound.playSfx('bounce')
      this.praiseError = check.message
      return
    }
    const key = this.pendingPropKey
    storage.savePraiseRecord(this.praiseDraft.trim(), key, getPropDisplayName(key), this.levelConfig.title)
    this.modal = ''
    this.praiseError = ''
    if (key === 'revive') {
      sound.playSfx('prop')
      this.extraTimeSec += 90
      wx.showToast({ title: '嘴真甜！免费续命 +90 秒 💕', icon: 'none' })
      return
    }
    this.changeProp(key, 1)
    wx.showToast({ title: check.message, icon: 'none' })
    this.executeProp(key)
  }

  // ---------- PK 同步 ----------

  pushPkProgressNow() {
    if (!this.pkRoomCode) return
    pkClient.syncPkProgress({
      roomCode: this.pkRoomCode,
      userId: this.myUserId,
      remaining: engine.countRemainingTiles(this.grid),
      totalTiles: this.levelConfig.rows * this.levelConfig.cols
    }).then(res => {
      if (res && res.errCode === 0 && res.data) this.applyPkRoomData(res.data)
    }).catch(() => {})
  }

  pollPkRoom() {
    pkClient.getPkRoom({ roomCode: this.pkRoomCode, userId: this.myUserId }).then(res => {
      if (res && res.errCode === 0 && res.data) this.applyPkRoomData(res.data)
    }).catch(() => {})
  }

  applyPkRoomData(data) {
    if (data.host && data.guest) {
      if (data.host.userId === this.myUserId) {
        this.pkOppName = data.guest.nickname || this.pkOppName
        this.pkOppProgress = Number(data.guest.progress || 0)
      } else {
        this.pkOppName = data.host.nickname || this.pkOppName
        this.pkOppProgress = Number(data.host.progress || 0)
      }
    }
    if ((data.status === 'aborted' || data.status === 'cancelled') && !this.modal) {
      this.isCleared = true
      sound.playSfx('bounce')
      this.pkAbortReason = data.endReason || `好友【${this.pkOppName}】退出了房间，本局已自动结束`
      this.modal = 'pkAbort'
      return
    }
    if (data.status === 'finished' && !this.modal) {
      this.isCleared = true
      this.pkWinnerName = data.winnerNickname || this.pkOppName
      this.pkDidIWin = data.winnerUserId === this.myUserId
      if (this.pkDidIWin) {
        sound.playSfx('win')
      } else {
        sound.playSfx('bounce')
        storage.applyPkLoserPenalty(this.pkWinnerName)
        this.playerNick = storage.getDisplayNickname()
      }
      this.modal = 'pkResult'
    }
  }

  // ---------- Canvas 2D 渲染 ----------

  render(ctx) {
    const { width: W, height: H, topSafe } = this.app
    this.hits.clear()

    // 背景
    ctx.fillStyle = this.wallpaper.pageBg || '#4CD07E'
    ctx.fillRect(0, 0, W, H)

    // 沉浸模式护眼深邃暗角聚光幕布
    if (this.zenT > 0.01) {
      ctx.save()
      ctx.fillStyle = `rgba(15, 23, 42, ${(0.34 * this.zenT).toFixed(3)})`
      ctx.fillRect(0, 0, W, H)
      ctx.restore()
    }

    // 加载页（右上角向左下角呼吸式斜格水波纹）
    if (this.loadingTimer > 0) {
      this.renderLoadingOverlay(ctx, W, H)
      return
    }

    // 1. 顶部导航与 HUD（开启沉浸时向上优雅滑出并淡出）
    if (this.zenT < 0.98) {
      ctx.save()
      ctx.globalAlpha = Math.max(0, 1 - this.zenT)
      ctx.translate(0, -this.zenT * 130)
      this.renderTopHud(ctx, W, topSafe)
      ctx.restore()
    }

    // 2. 棋盘主体（带可选晃屏 + 沉浸模式居中聚焦微放大）
    const sx = this.shakeTimer > 0 ? (Math.sin(this.time * 70) * this.shakeAmp) : 0
    const sy = this.shakeTimer > 0 ? (Math.cos(this.time * 65) * this.shakeAmp * 0.7) : 0
    const bt = this.getBoardTransform()
    ctx.save()
    ctx.translate(bt.cx + sx, bt.cy + sy)
    ctx.scale(bt.scale, bt.scale)
    ctx.translate(-bt.cx, -bt.baseCy)
    this.renderBoard(ctx)
    ctx.restore()

    // 3. 底部 4 个 3D 道具按钮（开启沉浸时向下优雅滑出并淡出）
    if (this.zenT < 0.98) {
      ctx.save()
      ctx.globalAlpha = Math.max(0, 1 - this.zenT)
      ctx.translate(0, this.zenT * 120)
      this.renderPropsBar(ctx, W, H)
      ctx.restore()
    }

    // 3.5 沉浸模式极简顶部微型浮标 + 炫酷极光扩散/收束光波
    if (this.zenT > 0.25) {
      this.renderZenMiniBar(ctx, W, topSafe)
    }
    if (this.zenWaveAge < 0.55) {
      this.renderZenAuroraWave(ctx, W, H)
    }

    // 4. 弹窗（打开任意弹窗时清空底层全部点击热区，彻底杜绝点击穿透）
    if (this.modal) {
      this.hits.clear()
      if (this.modal === 'praise') this.renderPraiseModal(ctx, W, H)
      else if (this.modal === 'timeout') this.renderTimeoutModal(ctx, W, H)
      else if (this.modal === 'recordReward') this.renderRecordRewardModal(ctx, W, H)
      else if (this.modal === 'victory') this.renderVictoryModal(ctx, W, H)
      else if (this.modal === 'pkResult') this.renderPkResultModal(ctx, W, H)
      else if (this.modal === 'pkAbort') this.renderPkAbortModal(ctx, W, H)
    }
  }

  renderLoadingOverlay(ctx, W, H) {
    ctx.fillStyle = '#34D37B'
    ctx.fillRect(0, 0, W, H)
    // 4×5 斜格从右上角向左下角呼吸水波纹
    const cols = 4
    const rows = 5
    const cw = W / cols
    const ch = H / rows
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const diag = r + (cols - 1 - c)
        const phase = this.time * 5.2 - diag * 0.55
        const scale = 0.84 + Math.sin(phase) * 0.18
        const alpha = 0.14 + (Math.sin(phase) + 1) * 0.1
        ctx.save()
        ctx.translate(c * cw + cw / 2, r * ch + ch / 2)
        ctx.rotate(Math.PI / 4)
        ctx.scale(scale, scale)
        roundRectPath(ctx, -26, -26, 52, 52, 12)
        ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(2)})`
        ctx.fill()
        ctx.restore()
      }
    }
    drawCartoonBox(ctx, W / 2 - 36, H / 2 - 56, 72, 72, 36, '#FFFFFF', '#1A1A1A', '#1A1A1A', 4)
    drawTextCenter(ctx, '🐑', W / 2, H / 2 - 19, 36, '#1A1A1A', false)
    drawTextCenter(ctx, `正在为 ${storage.getUserNickname()} 铺设 3D 砖块...`, W / 2, H / 2 + 44, 15, '#FFFFFF', true)
  }

  renderTopHud(ctx, W, topSafe) {
    const y1 = topSafe + 6
    // 返回按钮（1:1 复刻截图 9）
    drawCartoonBox(ctx, 8, y1, 68, 36, 18, '#FFFFFF', '#1A1A1A', '#1A1A1A', 3)
    drawTextCenter(ctx, this.mode === 'pk' ? '← 退出' : '← 返回', 42, y1 + 18, 12.5, '#1A1A1A', true)
    this.hits.add('game_back', 8, y1, 68, 40, () => {
      sound.playSfx('tap')
      if (this.mode === 'pk' && !this.isCleared) {
        wx.showModal({
          title: '退出 PK 确认',
          content: '中途退出将直接结束本局并通知对手，确定退出吗？',
          success: (r) => { if (r.confirm) this.app.goScene('pk') }
        })
      } else {
        this.app.goScene('home')
      }
    })

    // 深黑标题大胶囊（避让右上微信小游戏手柄+胶囊）
    const titleW = Math.max(142, Math.min(W - 216, 178))
    const tx = 84
    drawCartoonBox(ctx, tx, y1 - 2, titleW, 42, 13, '#1A1A1A', '#1A1A1A', '#0F172A', 2)
    const nextLv = storage.loadLocalRecords().length + 1
    const nextDeed = getPropertyDeedForLevel(nextLv)
    ctx.save()
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.font = 'bold 13px "PingFang SC", "Microsoft YaHei", sans-serif'
    ctx.fillStyle = '#FDE047'
    ctx.fillText(this.levelConfig.title, tx + 12, y1 + 11)
    ctx.font = '10.5px "PingFang SC", "Microsoft YaHei", sans-serif'
    ctx.fillStyle = '#E2E8F0'
    const subTxt = this.mode === 'pk' ? `房间号 ${this.pkRoomCode}` : `目标：第${nextLv}层 · ${nextDeed.city}${nextDeed.areaSqm}㎡`
    ctx.fillText(subTxt, tx + 12, y1 + 29)
    ctx.restore()

    // 第二行 HUD：3 个等宽白色圆角胶囊 + 2 个右侧方圆图标按钮（1:1 复刻截图 9）
    const y2 = y1 + 48
    const leftCount = engine.countRemainingTiles(this.grid)
    const isCountdown = sound.isCountdownEnabled() && this.levelConfig.timeLimitSec > 0
    const leftSec = Math.max(0, this.levelConfig.timeLimitSec + this.extraTimeSec - Math.floor(this.elapsedSec))
    const timeStr = isCountdown ? `⏳ ${storage.formatDuration(leftSec)}` : `⏱️ ${storage.formatDuration(this.elapsedSec)}`
    const urgent = isCountdown && leftSec <= 45

    const rightBtnsW = 104
    const pillGap = 5
    const pillW = Math.floor((W - 16 - rightBtnsW - pillGap * 3) / 3)

    drawCartoonBox(ctx, 8, y2, pillW, 28, 14, '#FFFFFF', '#1A1A1A', '#1A1A1A', 2)
    drawTextCenter(ctx, `🧱 ${leftCount}`, 8 + pillW / 2, y2 + 14, 12, '#1A1A1A', true)

    const p2x = 8 + pillW + pillGap
    drawCartoonBox(ctx, p2x, y2, pillW, 28, 14, '#FFFFFF', '#1A1A1A', '#1A1A1A', 2)
    drawTextCenter(ctx, `👣 ${this.steps}`, p2x + pillW / 2, y2 + 14, 12, '#1A1A1A', true)

    const p3x = p2x + pillW + pillGap
    drawCartoonBox(ctx, p3x, y2, pillW, 28, 14, urgent ? '#FEF2F2' : '#FFFFFF', urgent ? '#DC2626' : '#1A1A1A', '#1A1A1A', 2)
    drawTextCenter(ctx, timeStr, p3x + pillW / 2, y2 + 14, 11.5, urgent ? '#DC2626' : '#1A1A1A', true)

    const b1x = W - 106
    const b2x = W - 72
    const b3x = W - 38
    drawCartoonBox(ctx, b1x, y2, 30, 28, 9, '#FEF08A', '#1A1A1A', '#1A1A1A', 2)
    drawTextCenter(ctx, sound.isSoundMuted() ? '🔇' : '🔊', b1x + 15, y2 + 14, 13.5, '#1A1A1A', false)
    if (!this.zenMode) this.hits.add('hud_mute', b1x, y2, 30, 30, () => { sound.toggleSoundMute(); sound.playSfx('tap') })

    drawCartoonBox(ctx, b2x, y2, 30, 28, 9, '#E0F2FE', '#1A1A1A', '#1A1A1A', 2)
    drawTextCenter(ctx, '🔄', b2x + 15, y2 + 14, 13.5, '#1A1A1A', false)
    if (!this.zenMode) {
      this.hits.add('hud_restart', b2x, y2, 30, 30, () => {
        if (this.mode === 'pk') return
        sound.playSfx('tap')
        this.initLevel(this.mode, this.level, Date.now() % 100000, false)
      })
    }

    drawCartoonBox(ctx, b3x, y2, 30, 28, 9, '#F3E8FF', '#1A1A1A', '#1A1A1A', 2)
    drawTextCenter(ctx, '🧘', b3x + 15, y2 + 14, 14, '#1A1A1A', false)
    if (!this.zenMode) {
      this.hits.add('hud_zen', b3x, y2, 30, 30, () => this.toggleZenMode())
    }

    // PK 进度条
    let y3 = y2 + 35
    if (this.mode === 'pk') {
      const myPct = this.getMyPkProgress()
      drawCartoonBox(ctx, 10, y3, W - 20, 38, 12, '#FFFFFF', '#1A1A1A', '#1A1A1A', 3)
      const sideW = (W - 20 - 52) / 2
      drawTextCenter(ctx, `我 ${myPct}%`, 18 + sideW / 2, y3 + 12, 11, '#10B981', true)
      drawPill(ctx, 18, y3 + 22, sideW, 9, '#E2E8F0', '#1A1A1A', 1)
      if (myPct > 0) drawPill(ctx, 18, y3 + 22, Math.max(8, sideW * myPct / 100), 9, '#22C55E')

      drawPill(ctx, W / 2 - 16, y3 + 8, 32, 22, '#1A1A1A')
      drawTextCenter(ctx, 'VS', W / 2, y3 + 19, 10, '#FDE047', true)

      const rx = W / 2 + 20
      drawTextCenter(ctx, `${this.pkOppName.slice(0, 5)} ${this.pkOppProgress}%`, rx + sideW / 2, y3 + 12, 11, '#EF4444', true)
      drawPill(ctx, rx, y3 + 22, sideW, 9, '#E2E8F0', '#1A1A1A', 1)
      if (this.pkOppProgress > 0) drawPill(ctx, rx, y3 + 22, Math.max(8, sideW * this.pkOppProgress / 100), 9, '#EF4444')
      y3 += 44
    }

    // 提示/连击横幅
    const banner = this.comboBanner || this.hintBanner || this.levelConfig.subtitle
    const isHi = !!(this.comboBanner || this.hintBanner)
    drawPill(ctx, 18, y3, W - 36, 24, this.comboBanner ? '#FF4D6D' : (this.hintBanner ? '#FFD166' : 'rgba(255,255,255,0.22)'), isHi ? '#1A1A1A' : null, 1.5)
    drawTextCenter(ctx, banner.slice(0, 32), W / 2, y3 + 12, 10.5, this.comboBanner ? '#FFFFFF' : '#103A20', true)
  }

  renderZenMiniBar(ctx, W, topSafe) {
    const alpha = Math.min(1, (this.zenT - 0.25) / 0.75)
    const y = topSafe + 8
    const leftCount = engine.countRemainingTiles(this.grid)
    ctx.save()
    ctx.globalAlpha = alpha
    // 左侧极简半透明余砖胶囊
    drawPill(ctx, 12, y, 72, 28, 'rgba(15, 23, 42, 0.52)', 'rgba(255, 255, 255, 0.28)', 1.2)
    drawTextCenter(ctx, `🧱 ${leftCount}`, 48, y + 14, 12, '#FFFFFF', true)

    // 中左位置退出沉浸微光胶囊（完全避开右上微信胶囊）
    const exitX = 94
    const exitW = 104
    drawPill(ctx, exitX, y, exitW, 28, 'rgba(15, 23, 42, 0.62)', 'rgba(253, 224, 71, 0.75)', 1.5)
    drawTextCenter(ctx, '✨ 退出沉浸', exitX + exitW / 2, y + 14, 11.5, '#FEF08A', true)
    ctx.restore()

    if (this.zenMode) {
      this.hits.add('zen_exit', exitX - 4, y - 4, exitW + 8, 36, () => this.toggleZenMode())
    }
  }

  renderZenAuroraWave(ctx, W, H) {
    const p = Math.min(1, this.zenWaveAge / 0.55)
    const eased = 1 - Math.pow(1 - p, 3)
    const maxR = Math.hypot(W, H) * 0.62
    const r = this.zenWaveOpening ? (24 + eased * maxR) : (maxR * (1 - eased) + 24)
    const alpha = Math.sin(p * Math.PI) * 0.82
    ctx.save()
    ctx.globalAlpha = alpha
    ctx.beginPath()
    ctx.arc(W / 2, H / 2, r, 0, Math.PI * 2)
    ctx.lineWidth = 6 * (1 - p * 0.5)
    ctx.strokeStyle = this.zenWaveOpening ? '#FDE047' : '#38BDF8'
    ctx.stroke()

    ctx.beginPath()
    ctx.arc(W / 2, H / 2, Math.max(8, r - 18), 0, Math.PI * 2)
    ctx.lineWidth = 3
    ctx.strokeStyle = this.zenWaveOpening ? '#C084FC' : '#4ADE80'
    ctx.stroke()
    ctx.restore()
  }

  renderBoard(ctx) {
    // 外框
    drawCartoonBox(ctx, this.boardX - 5, this.boardY - 5, this.boardW + 10, this.boardH + 10, 14, this.wallpaper.boardFrameBg || '#F5E6CA', '#1A1A1A', '#1A1A1A', 5)
    roundRectPath(ctx, this.boardX, this.boardY, this.boardW, this.boardH, 10)
    ctx.fillStyle = this.wallpaper.boardStageBg || '#D9C4A1'
    ctx.fill()

    const rows = this.grid.length
    const cols = rows > 0 ? this.grid[0].length : 0
    const centerR = (rows - 1) / 2
    const centerC = (cols - 1) / 2
    const hasSpotlight = this.choiceTargets.length > 0 || this.hintMove !== null

    const deferredTiles = [] // 正在吸附/摇摆/高亮的砖块最后画在最上层

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const typeId = this.grid[r][c]
        if (typeId <= 0) continue

        let isTop = false
        if (this.snap && this.snap.sr === r && this.snap.sc === c) isTop = true
        else if (this.wobbleTypeId === typeId && this.wobbleTimer > 0) isTop = true
        else if (this.dragPx !== 0 && r >= this.dragMinR && r <= this.dragMaxR && c >= this.dragMinC && c <= this.dragMaxC) isTop = true

        if (isTop) {
          deferredTiles.push({ r, c, typeId })
        } else {
          this.drawSingleTile(ctx, r, c, typeId, centerR, centerC, hasSpotlight)
        }
      }
    }

    for (let i = 0; i < deferredTiles.length; i++) {
      const t = deferredTiles[i]
      this.drawSingleTile(ctx, t.r, t.c, t.typeId, centerR, centerC, hasSpotlight)
    }

    // 聚光灯提示光环与浮动气泡
    this.renderSpotlightOverlays(ctx)

    // 冲击波光环
    for (let i = 0; i < this.rings.length; i++) {
      const rg = this.rings[i]
      const p = rg.age / 0.36
      ctx.save()
      ctx.globalAlpha = Math.max(0, 1 - p)
      ctx.beginPath()
      ctx.arc(rg.x, rg.y, this.tileSize * (0.45 + p * 0.9), 0, Math.PI * 2)
      ctx.lineWidth = 3
      ctx.strokeStyle = rg.color
      ctx.stroke()
      ctx.restore()
    }

    // 重力碎裂碎片
    for (let i = 0; i < this.shards.length; i++) {
      const sh = this.shards[i]
      const alpha = Math.max(0, 1 - Math.max(0, (sh.age - 0.18) / 0.3))
      ctx.save()
      ctx.globalAlpha = alpha
      ctx.translate(sh.x, sh.y)
      ctx.rotate(sh.rot)
      roundRectPath(ctx, -sh.size / 2, -sh.size / 2, sh.size, sh.size, 2.5)
      ctx.fillStyle = sh.color
      ctx.fill()
      ctx.lineWidth = 1.2
      ctx.strokeStyle = sh.border
      ctx.stroke()
      ctx.restore()
    }

    // 浮字
    for (let i = 0; i < this.floats.length; i++) {
      const ft = this.floats[i]
      ctx.save()
      ctx.globalAlpha = Math.max(0, 1 - ft.age / 0.48)
      drawTextCenter(ctx, ft.text, ft.x, ft.y, 16, '#FF2E63', true)
      ctx.restore()
    }
  }

  drawSingleTile(ctx, r, c, typeId, centerR, centerC, hasSpotlight) {
    const brick = this.boardBricks[(typeId - 1) % this.boardBricks.length]
    let x = this.boardX + c * this.cellStep + this.tileGap
    let y = this.boardY + r * this.cellStep + this.tileGap
    let scale = 1
    let rot = 0
    let alpha = 1
    let borderCol = '#1A1A1A'

    // 1. 开场中心水波纹
    if (this.isRippling) {
      const dist = Math.sqrt((r - centerR) * (r - centerR) + (c - centerC) * (c - centerC))
      const delay = dist * 0.065
      const local = this.rippleTime - delay
      if (local < 0) return
      if (local < 0.16) {
        const p = local / 0.16
        scale = 0.2 + p * 1.02
        y -= Math.sin(p * Math.PI) * 10
        alpha = p
      } else if (local < 0.28) {
        const p = (local - 0.16) / 0.12
        scale = 1.22 - p * 0.22
      }
    } else {
      // 2. 线性吸附飞行
      if (this.snap && this.snap.sr === r && this.snap.sc === c) {
        const prog = Math.min(1, this.snap.elapsed / this.snap.dur) // 纯匀速 linear
        x += this.snap.distPx * prog * this.snap.dc
        y += this.snap.distPx * prog * this.snap.dr
        scale = 1.08
        borderCol = '#FF2E63'
      } else if (this.snap && this.snap.pr === r && this.snap.pc === c) {
        scale = 1.06
        borderCol = '#FF2E63'
      } else if (this.dragPx !== 0 && this.activePlan && r >= this.dragMinR && r <= this.dragMaxR && c >= this.dragMinC && c <= this.dragMaxC) {
        // 3. 实时跟手推砖
        x += this.dragPx * this.activePlan.dc
        y += this.dragPx * this.activePlan.dr
        scale = 1.04
      } else if (this.wobbleTypeId === typeId && this.wobbleTimer > 0) {
        // 4. 60/120fps 丝滑正弦摇摆
        const p = 1 - this.wobbleTimer / 0.48
        rot = Math.sin(p * Math.PI * 5) * 0.26 * (1 - p * 0.6)
        scale = 1.08
        borderCol = '#FF2E63'
      } else if (hasSpotlight) {
        const isChoice = this.choiceTargets.some(t => t.row === r && t.col === c)
        const isSel = this.selectedPos && this.selectedPos.row === r && this.selectedPos.col === c
        const isHint = this.hintMove && ((this.hintMove.from.row === r && this.hintMove.from.col === c) || (this.hintMove.to.row === r && this.hintMove.to.col === c))
        if (isChoice || isHint) {
          scale = 1.08 + Math.sin(this.time * 8) * 0.06
          y -= (Math.sin(this.time * 8) + 1) * 1.8
          borderCol = '#FF2E63'
        } else if (isSel) {
          borderCol = '#FF3B6B'
        } else {
          alpha = 0.36
        }
      } else if (this.selectedPos && this.selectedPos.row === r && this.selectedPos.col === c) {
        borderCol = '#FF3B6B'
      }
    }

    const s = this.tileSize
    ctx.save()
    ctx.globalAlpha = alpha
    ctx.translate(x + s / 2, y + s / 2)
    if (rot !== 0) ctx.rotate(rot)
    if (scale !== 1) ctx.scale(scale, scale)

    // 3D 底部立体厚度
    roundRectPath(ctx, -s / 2, -s / 2 + 2.5, s, s, 6)
    ctx.fillStyle = brick.id.startsWith('m') ? '#15803D' : (brick.border || '#94A3B8')
    ctx.fill()
    ctx.lineWidth = 1.4
    ctx.strokeStyle = borderCol
    ctx.stroke()

    // 砖块顶面
    roundRectPath(ctx, -s / 2, -s / 2, s, s - 2, 6)
    ctx.fillStyle = brick.bg || '#FFFDF7'
    ctx.fill()
    ctx.stroke()

    // 高清贴纸图片（预加载命中即刻满帧绘制）
    const img = getBrickImage(brick.id)
    if (img) {
      const pad = 2
      ctx.drawImage(img, -s / 2 + pad, -s / 2 + pad - 1, s - pad * 2, s - pad * 2 - 1)
    } else {
      drawTextCenter(ctx, brick.icon, 0, -1, Math.floor(s * 0.62), '#1A1A1A', false)
    }
    ctx.restore()
  }

  renderSpotlightOverlays(ctx) {
    const pulse = 1 + Math.sin(this.time * 8) * 0.08
    const drawHalo = (pos, color) => {
      const cx = this.boardX + pos.col * this.cellStep + this.tileGap + this.tileSize / 2
      const cy = this.boardY + pos.row * this.cellStep + this.tileGap + this.tileSize / 2
      const sz = (this.tileSize + 6) * pulse
      ctx.save()
      roundRectPath(ctx, cx - sz / 2, cy - sz / 2, sz, sz, 9)
      ctx.lineWidth = 3
      ctx.strokeStyle = color
      ctx.stroke()
      ctx.restore()
    }
    const drawBadge = (pos, text) => {
      const bw = Math.max(76, text.length * 12 + 16)
      const rawX = this.boardX + pos.col * this.cellStep + this.tileSize / 2 - bw / 2
      const bx = Math.max(this.boardX + 2, Math.min(this.boardX + this.boardW - bw - 2, rawX))
      const by = (pos.row <= 0 ? (this.boardY + this.tileSize + 6) : (this.boardY + pos.row * this.cellStep - 26)) + Math.sin(this.time * 9) * 2.5
      drawPill(ctx, bx, by, bw, 22, '#FF2E63', '#FFFFFF', 2)
      drawTextCenter(ctx, text, bx + bw / 2, by + 11, 11, '#FFFFFF', true)
    }

    if (this.choiceTargets.length > 0 && this.selectedPos) {
      drawHalo(this.selectedPos, '#FFD166')
      for (let i = 0; i < this.choiceTargets.length; i++) drawHalo(this.choiceTargets[i], '#FF2E63')
      drawBadge(this.selectedPos, '👆 选一个消除')
    } else if (this.hintMove) {
      const h = this.hintMove
      drawHalo(h.from, '#FFD166')
      drawHalo(h.to, '#FF2E63')
      if (h.kind === 'slide' && h.steps > 0) {
        const lx = this.boardX + (h.from.col + h.dc * h.steps) * this.cellStep + this.tileGap
        const ly = this.boardY + (h.from.row + h.dr * h.steps) * this.cellStep + this.tileGap
        ctx.save()
        ctx.setLineDash([4, 3])
        roundRectPath(ctx, lx, ly, this.tileSize, this.tileSize, 7)
        ctx.fillStyle = 'rgba(16,185,129,0.28)'
        ctx.fill()
        ctx.lineWidth = 2.5
        ctx.strokeStyle = '#10B981'
        ctx.stroke()
        ctx.restore()
        drawTextCenter(ctx, '落点', lx + this.tileSize / 2, ly + this.tileSize / 2, 10, '#065F46', true)
      }
      let txt = '👆 点这里'
      if (h.kind === 'slide') {
        if (h.dr < 0) txt = `⬆️ 上推${h.steps}格`
        else if (h.dr > 0) txt = `⬇️ 下推${h.steps}格`
        else if (h.dc < 0) txt = `⬅️ 左推${h.steps}格`
        else txt = `➡️ 右推${h.steps}格`
      }
      drawBadge(h.from, txt)
    }
  }

  renderPropsBar(ctx, W, H) {
    const items = [
      { key: 'undo', emoji: '↩️', name: '撤回', bg: '#3B82F6', bot: '#1A1A1A' },
      { key: 'hint', emoji: '💡', name: '提示', bg: '#FBBF24', bot: '#1A1A1A' },
      { key: 'shuffle', emoji: '🔀', name: '洗牌', bg: '#A855F7', bot: '#1A1A1A' },
      { key: 'eliminate', emoji: '🪄', name: '消一对', bg: '#F43F5E', bot: '#1A1A1A' }
    ]
    const pad = 10
    const gap = 8
    const bw = (W - pad * 2 - gap * 3) / 4
    const bh = 74
    const by = H - bh - 12

    for (let i = 0; i < 4; i++) {
      const it = items[i]
      const x = pad + i * (bw + gap)
      const cnt = this.propsInv[it.key] || 0
      const disabled = this.mode === 'pk' && cnt <= 0
      ctx.save()
      if (disabled) ctx.globalAlpha = 0.52
      drawCartoonBox(ctx, x, by, bw, bh, 14, it.bg, '#1A1A1A', it.bot, 4)
      const tagText = this.mode === 'pk' ? (cnt > 0 ? `剩${cnt}次` : '已用完') : (cnt > 0 ? `x${cnt}` : '夸夸领')
      drawPill(ctx, x + 12, by + 6, bw - 24, 18, cnt > 0 ? '#10B981' : (this.mode === 'pk' ? '#64748B' : '#1A1A1A'))
      drawTextCenter(ctx, tagText, x + bw / 2, by + 15, 10, '#FFFFFF', true)
      drawTextCenter(ctx, it.emoji, x + bw / 2, by + 39, 19, '#FFFFFF', false)
      drawTextCenter(ctx, it.name, x + bw / 2, by + 61, 12.5, '#FFFFFF', true)
      ctx.restore()
      this.hits.add(`prop_${it.key}`, x, by, bw, bh + 4, () => this.onPropTap(it.key))
    }
  }

  // ---------- 弹窗渲染 ----------

  renderPraiseModal(ctx, W, H) {
    // 1:1 复刻截图 10（自适应提示语高度 + 输入框裁剪，永不溢出）
    ctx.fillStyle = 'rgba(15,23,42,0.58)'
    ctx.fillRect(0, 0, W, H)
    const cw = W - 32
    const cx = 16
    const promptText = `想白嫖免费道具？先真诚夸夸${this.partnerName}一句吧！敷衍或复读可是不给过的哦 😊`
    const promptH = measureWrappedTextHeight(ctx, promptText, cw - 44, 19, 12.5, false)
    const inpOffset = 66 + promptH + 10
    const ch = inpOffset + 82 + 24 + 44 + 22
    const cy = (H - ch) / 2
    drawCartoonBox(ctx, cx, cy, cw, ch, 22, '#FFFFFF', '#1A1A1A', '#1A1A1A', 5)

    // 内部顶部黑色椭圆标题胶囊 + 亮黄粗体字
    const pillText = `夸夸【${this.partnerName}】领【${getPropDisplayName(this.pendingPropKey)}】`
    const pillW = Math.min(cw - 36, Math.max(200, pillText.length * 12.5 + 24))
    drawPill(ctx, W / 2 - pillW / 2, cy + 20, pillW, 34, '#1A1A1A')
    drawTextCenter(ctx, pillText, W / 2, cy + 37, 13, '#FDE047', true)

    drawWrappedText(ctx, promptText, cx + 22, cy + 66, cw - 44, 19, 12.5, '#475569', 'center', false)

    // 干净白底黑框输入区（带 clip 防止超长文字溢出框外）
    const inpY = cy + inpOffset
    ctx.save()
    roundRectPath(ctx, cx + 22, inpY, cw - 44, 82, 14)
    ctx.fillStyle = '#FFFFFF'
    ctx.fill()
    ctx.lineWidth = 2
    ctx.strokeStyle = '#1A1A1A'
    ctx.stroke()
    ctx.clip()
    if (this.praiseDraft) {
      drawWrappedText(ctx, this.praiseDraft, cx + 32, inpY + 10, cw - 64, 20, 14, '#1A1A1A', 'left', false)
    } else {
      drawWrappedText(ctx, `例如：${this.partnerName}天下第一帅，超温柔超宠我，最爱你啦！`, cx + 32, inpY + 12, cw - 64, 20, 13, '#64748B', 'left', false)
    }
    ctx.restore()
    this.hits.add('pr_input', cx + 22, inpY, cw - 44, 82, () => {
      openNativeKeyboard(this.praiseDraft, 120, 'done', (val) => {
        this.praiseDraft = val
        this.praiseError = ''
      }, (val) => {
        if (val) this.praiseDraft = val
      })
    })

    if (this.praiseError) {
      drawTextCenter(ctx, this.praiseError.slice(0, 28), W / 2, inpY + 94, 11, '#EF4444', true)
    }

    // 底部 35% 白按钮 + 65% 红按钮
    const innerW = cw - 44
    const leftW = Math.floor(innerW * 0.34)
    const rightW = innerW - leftW - 10
    const btnY = inpY + 106
    drawCartoonBox(ctx, cx + 22, btnY, leftW, 44, 13, '#FFFFFF', '#1A1A1A', '#1A1A1A', 3)
    drawTextCenter(ctx, '先不领了', cx + 22 + leftW / 2, btnY + 22, 13, '#1A1A1A', true)
    this.hits.add('pr_cancel', cx + 22, btnY, leftW, 48, () => { this.modal = '' })

    drawCartoonBox(ctx, cx + 22 + leftW + 10, btnY, rightW, 44, 13, '#EF4444', '#1A1A1A', '#1A1A1A', 3)
    drawTextCenter(ctx, '夸完领道具 🎁', cx + 22 + leftW + 10 + rightW / 2, btnY + 22, 13.5, '#FFFFFF', true)
    this.hits.add('pr_submit', cx + 22 + leftW + 10, btnY, rightW, 48, () => this.submitPraise())
  }

  renderTimeoutModal(ctx, W, H) {
    ctx.fillStyle = 'rgba(15,23,42,0.72)'
    ctx.fillRect(0, 0, W, H)
    const cw = W - 48
    const ch = 240
    const cx = 24
    const cy = (H - ch) / 2
    drawCartoonBox(ctx, cx, cy, cw, ch, 20, '#FFFFFF', '#1A1A1A', '#1A1A1A', 5)
    drawTextCenter(ctx, '⏰ 时间到啦！', W / 2, cy + 36, 18, '#DC2626', true)
    drawTextCenter(ctx, `还差 ${engine.countRemainingTiles(this.grid)} 块砖就通关啦！`, W / 2, cy + 68, 13, '#475569', false)

    drawCartoonBox(ctx, cx + 20, cy + 102, cw - 40, 46, 14, '#FF4D6D', '#1A1A1A', '#BE123C', 4)
    drawTextCenter(ctx, `💌 夸夸${this.partnerName}免费续命 +90 秒`, W / 2, cy + 125, 14, '#FFFFFF', true)
    this.hits.add('to_revive', cx + 20, cy + 102, cw - 40, 50, () => {
      this.pendingPropKey = 'revive'
      this.praiseDraft = ''
      this.praiseError = ''
      this.modal = 'praise'
    })

    drawCartoonBox(ctx, cx + 20, cy + 164, cw - 40, 42, 14, '#F1F5F9', '#1A1A1A', '#94A3B8', 3)
    drawTextCenter(ctx, '🔄 重新挑战本关', W / 2, cy + 185, 13, '#1A1A1A', true)
    this.hits.add('to_retry', cx + 20, cy + 164, cw - 40, 46, () => {
      this.initLevel(this.mode, this.level, Date.now() % 100000, false)
    })
  }

  spawnRewardConfetti() {
    const { width: W, height: H } = this.app
    const colors = ['#FDE047', '#FF4D6D', '#38BDF8', '#4ADE80', '#C084FC', '#FB923C']
    this.confetti = []
    for (let i = 0; i < 30; i++) {
      this.confetti.push({
        x: Math.random() * W,
        y: Math.random() * H * 0.7 - H * 0.2,
        vx: (Math.random() - 0.5) * 32,
        vy: 55 + Math.random() * 65,
        w: 7 + Math.random() * 5,
        h: 4 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 6,
        phase: Math.random() * 6.28,
        color: colors[i % colors.length]
      })
    }
  }

  renderRecordRewardModal(ctx, W, H) {
    const rr = this.recordReward || { newRecordFloor: this.level, unlockedBrick: null, totalFragments: 1 }
    const brick = rr.unlockedBrick
    const frags = rr.totalFragments || 1
    const litCount = frags >= 9 ? 9 : frags
    const remainNeed = Math.max(0, 9 - frags)
    const fragTip = frags >= 9
      ? `🎉 已集齐 ${frags} 片！去首页「壁纸馆」即可兑换整张绝版壁纸！`
      : `当前进度 ${frags}/9 · 再破 ${remainNeed} 层纪录即可兑换绝版棋盘壁纸 🔥`

    // 1. 深邃夜空遮罩 + 背后旋转金色荣耀放射光芒
    ctx.fillStyle = 'rgba(15,23,42,0.76)'
    ctx.fillRect(0, 0, W, H)

    ctx.save()
    ctx.translate(W / 2, H / 2 - 20)
    ctx.rotate(this.time * 0.42)
    const rayCount = 12
    const rayR = Math.max(W, H) * 0.72
    for (let i = 0; i < rayCount; i++) {
      const a0 = (i * Math.PI * 2) / rayCount
      const a1 = a0 + Math.PI / rayCount * 0.72
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.arc(0, 0, rayR, a0, a1)
      ctx.closePath()
      ctx.fillStyle = i % 2 === 0 ? 'rgba(253, 224, 71, 0.13)' : 'rgba(251, 146, 60, 0.08)'
      ctx.fill()
    }
    ctx.restore()

    // 2. 飘落庆功彩带粒子
    for (let i = 0; i < this.confetti.length; i++) {
      const cf = this.confetti[i]
      ctx.save()
      ctx.translate(cf.x, cf.y)
      ctx.rotate(cf.rot)
      ctx.fillStyle = cf.color
      ctx.fillRect(-cf.w / 2, -cf.h / 2, cf.w, cf.h)
      ctx.restore()
    }

    // 3. 动态测算卡片高度（全机型兼容不溢出）
    const cw = W - 32
    const cx = 16
    const fragTipH = measureWrappedTextHeight(ctx, fragTip, cw - 56, 16, 11, true)
    const brickCardH = brick ? 104 : 0
    const fragCardH = 88 + fragTipH + 14
    const ch = 64 + (brick ? brickCardH + 14 : 0) + fragCardH + 74
    const cy = Math.max(this.app.topSafe + 24, (H - ch) / 2)

    drawCartoonBox(ctx, cx, cy, cw, ch, 22, '#FFFFFF', '#1A1A1A', '#1A1A1A', 5)

    // 顶部冲破框线的红金荣耀缎带
    const ribW = Math.min(cw - 24, 244)
    drawCartoonBox(ctx, W / 2 - ribW / 2, cy - 18, ribW, 36, 18, '#EF4444', '#1A1A1A', '#991B1B', 3)
    drawTextCenter(ctx, `🏆 破纪录福利 · 第 ${rr.newRecordFloor} 层`, W / 2, cy, 13.5, '#FEF08A', true)

    drawTextCenter(ctx, '太厉害啦！解锁专属限定福利，继续冲刺新高度 ✨', W / 2, cy + 38, 11.5, '#64748B', true)

    let curY = cy + 56

    // 福利卡 1：新砖块皮肤解锁卡 + 一键装备
    if (brick) {
      drawCartoonBox(ctx, cx + 14, curY, cw - 28, brickCardH, 16, '#FFF7ED', '#1A1A1A', '#F59E0B', 3)
      // 左侧 3D 砖块实物展示框
      const bx = cx + 26
      const by = curY + 18
      const bs = 66
      const pulse = 1 + Math.sin(this.time * 5.5) * 0.04
      ctx.save()
      ctx.translate(bx + bs / 2, by + bs / 2)
      ctx.scale(pulse, pulse)
      drawCartoonBox(ctx, -bs / 2, -bs / 2, bs, bs, 13, brick.bg || '#FFFDF7', '#1A1A1A', brick.border || '#F59E0B', 4)
      const img = getBrickImage(brick.id)
      if (img) ctx.drawImage(img, -bs / 2 + 6, -bs / 2 + 5, bs - 12, bs - 12)
      else drawTextCenter(ctx, brick.icon, 0, -1, 32, '#1A1A1A', false)
      ctx.restore()

      // NEW 角标
      drawPill(ctx, bx - 4, by - 7, 36, 16, '#EF4444', '#1A1A1A', 1.2)
      drawTextCenter(ctx, 'NEW', bx + 14, by + 1, 9, '#FEF08A', true)

      // 右侧信息 + 一键换上按钮
      const infoX = bx + bs + 14
      const infoW = cx + cw - 26 - infoX
      ctx.save()
      ctx.textAlign = 'left'
      ctx.textBaseline = 'middle'
      ctx.font = 'bold 11px "PingFang SC", "Microsoft YaHei", sans-serif'
      ctx.fillStyle = '#D97706'
      ctx.fillText('🎨 解锁限定砖块皮肤', infoX, curY + 22)
      ctx.font = 'bold 15px "PingFang SC", "Microsoft YaHei", sans-serif'
      ctx.fillStyle = '#1A1A1A'
      ctx.fillText(brick.name, infoX, curY + 46)
      ctx.restore()

      const eqW = Math.min(infoW, 118)
      const eqY = curY + 62
      const eqBg = this.rewardBrickEquipped ? '#10B981' : '#FDE047'
      const eqBot = this.rewardBrickEquipped ? '#047857' : '#CA8A04'
      drawCartoonBox(ctx, infoX, eqY, eqW, 28, 10, eqBg, '#1A1A1A', eqBot, 2)
      drawTextCenter(ctx, this.rewardBrickEquipped ? '✅ 已换上棋盘' : '✨ 一键换上', infoX + eqW / 2, eqY + 14, 11, this.rewardBrickEquipped ? '#FFFFFF' : '#1A1A1A', true)
      this.hits.add('rr_equip', infoX, eqY, eqW, 30, () => {
        if (this.rewardBrickEquipped) return
        sound.playSfx('prop')
        replaceBrickSlot(0, brick.id)
        this.collection = loadCollectionState()
        this.boardBricks = getActiveBoardBricks(this.collection)
        this.rewardBrickEquipped = true
        wx.showToast({ title: `已换上【${brick.name}】，下关直接用！`, icon: 'none' })
      })

      curY += brickCardH + 14
    }

    // 福利卡 2：棋盘背景壁纸碎片 +1 + 9 格可视化进度条
    drawCartoonBox(ctx, cx + 14, curY, cw - 28, fragCardH, 16, '#EEF2FF', '#1A1A1A', '#6366F1', 3)
    ctx.save()
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.font = 'bold 13px "PingFang SC", "Microsoft YaHei", sans-serif'
    ctx.fillStyle = '#312E81'
    ctx.fillText('🧩 棋盘背景壁纸碎片', cx + 28, curY + 24)
    ctx.restore()

    drawPill(ctx, cx + cw - 76, curY + 13, 48, 22, '#FF2E63', '#1A1A1A', 1.5)
    drawTextCenter(ctx, '+1 片', cx + cw - 52, curY + 24, 11, '#FFFFFF', true)

    // 9 格可视化拼图碎片槽
    const cellGap = 4
    const cellsAreaW = cw - 56
    const cellSz = Math.floor((cellsAreaW - cellGap * 8) / 9)
    const rowStartX = cx + 28 + Math.floor((cellsAreaW - (cellSz * 9 + cellGap * 8)) / 2)
    const rowY = curY + 46
    for (let i = 0; i < 9; i++) {
      const gx = rowStartX + i * (cellSz + cellGap)
      const isLit = i < litCount
      const isNewest = i === litCount - 1
      ctx.save()
      if (isNewest) {
        const s = 1 + Math.sin(this.time * 8) * 0.08
        ctx.translate(gx + cellSz / 2, rowY + cellSz / 2)
        ctx.scale(s, s)
        roundRectPath(ctx, -cellSz / 2, -cellSz / 2, cellSz, cellSz, 6)
        ctx.fillStyle = '#FDE047'
        ctx.fill()
        ctx.lineWidth = 2
        ctx.strokeStyle = '#FF2E63'
        ctx.stroke()
        drawTextCenter(ctx, '✨', 0, 0, Math.max(10, cellSz * 0.5), '#1A1A1A', false)
      } else {
        roundRectPath(ctx, gx, rowY, cellSz, cellSz, 6)
        ctx.fillStyle = isLit ? '#FDE047' : '#E2E8F0'
        ctx.fill()
        ctx.lineWidth = 1.4
        ctx.strokeStyle = isLit ? '#1A1A1A' : '#94A3B8'
        ctx.stroke()
        drawTextCenter(ctx, isLit ? '🧩' : '?', gx + cellSz / 2, rowY + cellSz / 2, Math.max(10, cellSz * 0.48), isLit ? '#1A1A1A' : '#94A3B8', true)
      }
      ctx.restore()
    }

    drawWrappedText(ctx, fragTip, cx + 28, rowY + cellSz + 10, cw - 56, 16, 11, frags >= 9 ? '#047857' : '#4338CA', 'center', true)
    curY += fragCardH + 16

    // 底部大号红金确认按钮
    drawCartoonBox(ctx, cx + 16, curY, cw - 32, 46, 14, '#EF4444', '#1A1A1A', '#991B1B', 4)
    drawTextCenter(ctx, '🎉 开心收下，领取房产证', W / 2, curY + 23, 14.5, '#FEF08A', true)
    this.hits.add('rr_claim', cx + 16, curY, cw - 32, 50, () => {
      sound.playSfx('prop')
      this.modal = 'victory'
    })
  }

  renderVictoryModal(ctx, W, H) {
    const d = this.earnedDeed || getPropertyDeedForLevel(1)
    ctx.fillStyle = 'rgba(15,23,42,0.72)'
    ctx.fillRect(0, 0, W, H)
    const cw = W - 36
    const ch = 430
    const cx = 18
    const cy = (H - ch) / 2
    drawCartoonBox(ctx, cx, cy, cw, ch, 22, '#FFFFFF', '#1A1A1A', '#1A1A1A', 5)
    drawTextCenter(ctx, '🎉 恭喜通关 · 盖高 1 层！', W / 2, cy + 32, 17, '#1A1A1A', true)
    drawTextCenter(ctx, `用时 ${storage.formatDuration(this.elapsedSec)} · 共 ${this.steps} 步`, W / 2, cy + 56, 12, '#64748B', false)

    // 红本不动产权证书
    drawCartoonBox(ctx, cx + 16, cy + 74, cw - 32, 152, 14, '#DC2626', '#1A1A1A', '#991B1B', 4)
    drawTextCenter(ctx, `🏛️ 不动产权证书 · ${d.badgeIcon}${d.tierName}`, W / 2, cy + 98, 13, '#FEF08A', true)
    drawTextCenter(ctx, d.certNo, W / 2, cy + 118, 10, '#FECACA', false)
    drawTextCenter(ctx, `权利人：${storage.getUserNickname()}（及最爱她的${this.partnerName}）`, W / 2, cy + 144, 12, '#FFFFFF', true)
    drawTextCenter(ctx, `坐落：${d.fullAddress}`, W / 2, cy + 168, 11, '#FFFFFF', false)
    drawTextCenter(ctx, `${d.layout} (${d.areaSqm}㎡) · 估值 ${d.valueText}`, W / 2, cy + 194, 12, '#FEF08A', true)

    if (this.recordReward && this.recordReward.isNewRecord) {
      drawPill(ctx, cx + 16, cy + 238, cw - 32, 28, '#FEF9C3', '#CA8A04', 1.5)
      drawTextCenter(ctx, `🧩 破纪录奖励：壁纸碎片 +1（当前 ${this.recordReward.totalFragments}/9）`, W / 2, cy + 252, 11, '#854D0E', true)
    }

    drawWrappedText(ctx, `💌 ${this.victoryNote}`, cx + 22, cy + 276, cw - 44, 18, 12, '#BE123C', 'left', false)

    const nextTxt = (this.mode === 'daily' && this.level === 1) ? '挑战每日魔鬼第 2 关 🔥' : '继续下一关 · 冲刺新豪宅 🏗️'
    drawCartoonBox(ctx, cx + 16, cy + 324, cw - 32, 44, 14, '#FF4D6D', '#1A1A1A', '#BE123C', 4)
    drawTextCenter(ctx, nextTxt, W / 2, cy + 346, 14, '#FFFFFF', true)
    this.hits.add('vic_next', cx + 16, cy + 324, cw - 32, 48, () => {
      sound.playSfx('tap')
      if (this.mode === 'daily' && this.level === 1) {
        this.initLevel('daily', 2, 0, true)
      } else {
        this.initLevel('free', storage.loadLocalRecords().length + 1, 0, true)
      }
    })

    drawCartoonBox(ctx, cx + 16, cy + 378, cw - 32, 38, 12, '#F1F5F9', '#1A1A1A', '#94A3B8', 3)
    drawTextCenter(ctx, '返回楼盘首页', W / 2, cy + 397, 13, '#1A1A1A', true)
    this.hits.add('vic_home', cx + 16, cy + 378, cw - 32, 42, () => {
      sound.playSfx('tap')
      this.app.goScene('home')
    })
  }

  renderPkResultModal(ctx, W, H) {
    ctx.fillStyle = 'rgba(15,23,42,0.74)'
    ctx.fillRect(0, 0, W, H)
    const cw = W - 44
    const cx = 22
    const msg = this.pkDidIWin
      ? `好友【${this.pkOppName}】已被挂上 2 小时败将称号！`
      : `你的昵称已被强制改为 ${this.playerNick}（持续2小时不可删除）`
    const msgH = measureWrappedTextHeight(ctx, msg, cw - 44, 20, 13, true)
    const btn1YOffset = Math.max(132, 70 + msgH + 22)
    const ch = btn1YOffset + 114
    const cy = (H - ch) / 2
    drawCartoonBox(ctx, cx, cy, cw, ch, 20, '#FFFFFF', '#1A1A1A', '#1A1A1A', 5)
    drawTextCenter(ctx, this.pkDidIWin ? '🏆 PK 大获全胜！' : '😈 PK 惜败受罚啦！', W / 2, cy + 36, 18, this.pkDidIWin ? '#10B981' : '#DC2626', true)
    drawWrappedText(ctx, msg, cx + 22, cy + 70, cw - 44, 20, 13, '#1A1A1A', 'center', true)

    drawCartoonBox(ctx, cx + 20, cy + btn1YOffset, cw - 40, 44, 14, '#FF4D6D', '#1A1A1A', '#BE123C', 4)
    drawTextCenter(ctx, '⚔️ 再开一局 PK', W / 2, cy + btn1YOffset + 22, 14, '#FFFFFF', true)
    this.hits.add('pkr_again', cx + 20, cy + btn1YOffset, cw - 40, 48, () => this.app.goScene('pk'))

    drawCartoonBox(ctx, cx + 20, cy + btn1YOffset + 56, cw - 40, 40, 12, '#F1F5F9', '#1A1A1A', '#94A3B8', 3)
    drawTextCenter(ctx, '返回首页', W / 2, cy + btn1YOffset + 76, 13, '#1A1A1A', true)
    this.hits.add('pkr_home', cx + 20, cy + btn1YOffset + 56, cw - 40, 44, () => this.app.goScene('home'))
  }

  renderPkAbortModal(ctx, W, H) {
    ctx.fillStyle = 'rgba(15,23,42,0.74)'
    ctx.fillRect(0, 0, W, H)
    const cw = W - 44
    const cx = 22
    const reasonH = measureWrappedTextHeight(ctx, this.pkAbortReason, cw - 44, 20, 13, false)
    const btnYOffset = Math.max(128, 66 + reasonH + 22)
    const ch = btnYOffset + 66
    const cy = (H - ch) / 2
    drawCartoonBox(ctx, cx, cy, cw, ch, 20, '#FFFFFF', '#1A1A1A', '#1A1A1A', 5)
    drawTextCenter(ctx, '🚪 对局已自动结束', W / 2, cy + 36, 17, '#1A1A1A', true)
    drawWrappedText(ctx, this.pkAbortReason, cx + 22, cy + 66, cw - 44, 20, 13, '#475569', 'center', false)

    drawCartoonBox(ctx, cx + 20, cy + btnYOffset, cw - 40, 44, 14, '#FF4D6D', '#1A1A1A', '#BE123C', 4)
    drawTextCenter(ctx, '返回 PK 大厅', W / 2, cy + btnYOffset + 22, 14, '#FFFFFF', true)
    this.hits.add('pka_back', cx + 20, cy + btnYOffset, cw - 40, 48, () => this.app.goScene('pk'))
  }
}

module.exports = GameScene
