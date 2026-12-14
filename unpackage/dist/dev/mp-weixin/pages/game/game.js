"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_gameEngine = require("../../utils/game-engine.js");
const utils_collection = require("../../utils/collection.js");
const utils_praiseValidator = require("../../utils/praise-validator.js");
const utils_realEstate = require("../../utils/real-estate.js");
const utils_cloudService = require("../../utils/cloud-service.js");
const utils_sound = require("../../utils/sound.js");
class SlotItem extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          key: { type: String, optional: false },
          left: { type: Number, optional: false },
          top: { type: Number, optional: false }
        };
      },
      name: "SlotItem"
    };
  }
  constructor(options, metadata = SlotItem.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.key = this.__props__.key;
    this.left = this.__props__.left;
    this.top = this.__props__.top;
    delete this.__props__;
  }
}
class RenderTile extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          key: { type: String, optional: false },
          row: { type: Number, optional: false },
          col: { type: Number, optional: false },
          left: { type: Number, optional: false },
          top: { type: Number, optional: false },
          icon: { type: String, optional: false },
          bg: { type: String, optional: false },
          border: { type: String, optional: false },
          borderBottom: { type: String, optional: false },
          extraClass: { type: String, optional: false },
          opacityVal: { type: Number, optional: false },
          tileTransform: { type: String, optional: false }
        };
      },
      name: "RenderTile"
    };
  }
  constructor(options, metadata = RenderTile.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.key = this.__props__.key;
    this.row = this.__props__.row;
    this.col = this.__props__.col;
    this.left = this.__props__.left;
    this.top = this.__props__.top;
    this.icon = this.__props__.icon;
    this.bg = this.__props__.bg;
    this.border = this.__props__.border;
    this.borderBottom = this.__props__.borderBottom;
    this.extraClass = this.__props__.extraClass;
    this.opacityVal = this.__props__.opacityVal;
    this.tileTransform = this.__props__.tileTransform;
    delete this.__props__;
  }
}
class DragDelta extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          dx: { type: Number, optional: false },
          dy: { type: Number, optional: false }
        };
      },
      name: "DragDelta"
    };
  }
  constructor(options, metadata = DragDelta.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.dx = this.__props__.dx;
    this.dy = this.__props__.dy;
    delete this.__props__;
  }
}
class BurstRing extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          id: { type: Number, optional: false },
          left: { type: Number, optional: false },
          top: { type: Number, optional: false },
          color: { type: String, optional: false },
          expanded: { type: Boolean, optional: false }
        };
      },
      name: "BurstRing"
    };
  }
  constructor(options, metadata = BurstRing.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.id = this.__props__.id;
    this.left = this.__props__.left;
    this.top = this.__props__.top;
    this.color = this.__props__.color;
    this.expanded = this.__props__.expanded;
    delete this.__props__;
  }
}
class FxParticle extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          id: { type: Number, optional: false },
          startX: { type: Number, optional: false },
          startY: { type: Number, optional: false },
          endX: { type: Number, optional: false },
          endY: { type: Number, optional: false },
          size: { type: Number, optional: false },
          color: { type: String, optional: false },
          flying: { type: Boolean, optional: false }
        };
      },
      name: "FxParticle"
    };
  }
  constructor(options, metadata = FxParticle.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.id = this.__props__.id;
    this.startX = this.__props__.startX;
    this.startY = this.__props__.startY;
    this.endX = this.__props__.endX;
    this.endY = this.__props__.endY;
    this.size = this.__props__.size;
    this.color = this.__props__.color;
    this.flying = this.__props__.flying;
    delete this.__props__;
  }
}
class HitFloat extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          id: { type: Number, optional: false },
          x: { type: Number, optional: false },
          y: { type: Number, optional: false },
          text: { type: String, optional: false },
          rising: { type: Boolean, optional: false }
        };
      },
      name: "HitFloat"
    };
  }
  constructor(options, metadata = HitFloat.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.id = this.__props__.id;
    this.x = this.__props__.x;
    this.y = this.__props__.y;
    this.text = this.__props__.text;
    this.rising = this.__props__.rising;
    delete this.__props__;
  }
}
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "game",
  setup(__props) {
    const PARTICLE_COLORS = [
      "#FFD166",
      "#FF4D6D",
      "#00E5FF",
      "#A78BFA",
      "#FF9F1C",
      "#FFFFFF"
    ];
    const statusBarHeight = common_vendor.ref(28);
    const mode = common_vendor.ref("free");
    const level = common_vendor.ref(1);
    const levelConfig = common_vendor.ref(utils_gameEngine.getLevelConfig("free", 1));
    const soundMuted = common_vendor.ref(utils_sound.isSoundMuted());
    const showLoadingOverlay = common_vendor.ref(true);
    const collectionState = common_vendor.ref(utils_collection.loadCollectionState());
    const activeBoardBricks = common_vendor.computed(() => {
      return utils_collection.getActiveBoardBricks(collectionState.value);
    });
    const activeWallpaper = common_vendor.computed(() => {
      return utils_collection.getWallpaperById(collectionState.value.activeWallpaperId);
    });
    const cellStep = common_vendor.ref(33);
    const tileGap = common_vendor.ref(3);
    const tileSize = common_vendor.computed(() => {
      return Math.max(20, cellStep.value - tileGap.value);
    });
    const iconFontSize = common_vendor.computed(() => {
      return Math.max(14, Math.floor(tileSize.value * 0.6));
    });
    const boardWidth = common_vendor.computed(() => {
      return levelConfig.value.cols * cellStep.value + tileGap.value;
    });
    const boardHeight = common_vendor.computed(() => {
      return levelConfig.value.rows * cellStep.value + tileGap.value;
    });
    const grid = common_vendor.ref([]);
    const undoStack = common_vendor.ref([]);
    const selectedPos = common_vendor.ref(null);
    const hintMove = common_vendor.ref(null);
    const hintBanner = common_vendor.ref("");
    const steps = common_vendor.ref(0);
    const elapsedSec = common_vendor.ref(0);
    const comboCount = common_vendor.ref(0);
    const lastMatchAt = common_vendor.ref(0);
    const comboBanner = common_vendor.ref("");
    const isCleared = common_vendor.ref(false);
    const rippleWaveStep = common_vendor.ref(-2);
    let rippleTimerId = 0;
    let loadingTimerId = 0;
    const shakeX = common_vendor.ref(0);
    const shakeY = common_vendor.ref(0);
    const burstRings = common_vendor.ref([]);
    const particles = common_vendor.ref([]);
    const hitFloats = common_vendor.ref([]);
    let fxSeed = 1;
    const propsInv = common_vendor.ref(utils_cloudService.loadProps());
    const showPraiseModal = common_vendor.ref(false);
    const pendingPropKey = common_vendor.ref("");
    const praiseInput = common_vendor.ref("");
    const praiseError = common_vendor.ref("");
    const showVictoryModal = common_vendor.ref(false);
    const victoryMessagesPool = common_vendor.ref(utils_praiseValidator.DEFAULT_VICTORY_MESSAGES);
    const victoryLoveNote = common_vendor.ref(utils_praiseValidator.DEFAULT_VICTORY_MESSAGES[0]);
    const earnedDeed = common_vendor.ref(utils_realEstate.getPropertyDeedForLevel(1));
    const recordReward = common_vendor.ref(null);
    const currentFloorBase = common_vendor.ref(utils_cloudService.loadLocalRecords().length);
    const lastTapRow = common_vendor.ref(-1);
    const lastTapCol = common_vendor.ref(-1);
    const lastTapAt = common_vendor.ref(0);
    const wobbleTypeId = common_vendor.ref(0);
    const wobbleAngle = common_vendor.ref(0);
    let wobbleTimerId = 0;
    const isDragging = common_vendor.ref(false);
    const dragStartRow = common_vendor.ref(-1);
    const dragStartCol = common_vendor.ref(-1);
    const dragStartX = common_vendor.ref(0);
    const dragStartY = common_vendor.ref(0);
    const dragLastDx = common_vendor.ref(0);
    const dragLastDy = common_vendor.ref(0);
    const dragLocked = common_vendor.ref(false);
    const activePlan = common_vendor.ref(null);
    const dragOffsetCells = common_vendor.ref(0);
    const dragVisualMap = common_vendor.ref(/* @__PURE__ */ new Map());
    let timerId = 0;
    let comboTimerId = 0;
    const remainingCount = common_vendor.computed(() => {
      return utils_gameEngine.countRemainingTiles(grid.value);
    });
    const timeText = common_vendor.computed(() => {
      return utils_cloudService.formatDuration(elapsedSec.value);
    });
    const pendingPropName = common_vendor.computed(() => {
      return utils_praiseValidator.getPropDisplayName(pendingPropKey.value);
    });
    const nextDeedPreview = common_vendor.computed(() => {
      const nextD = utils_realEstate.getPropertyDeedForLevel(currentFloorBase.value + 1);
      return `第${nextD.level}层 · ${nextD.city}${nextD.areaSqm}㎡`;
    });
    const victoryNextBtnText = common_vendor.computed(() => {
      if (mode.value == "daily" && level.value == 1) {
        return "挑战每日第 2 关 · 再盖 1 层 🔥";
      }
      const nextLv = mode.value == "daily" ? currentFloorBase.value + 1 : level.value + 1;
      const nextDeed = utils_realEstate.getPropertyDeedForLevel(currentFloorBase.value + 1);
      return `继续第 ${nextLv} 关 · 冲刺${nextDeed.city}房产证 🏗️`;
    });
    const slotList = common_vendor.computed(() => {
      const list = [];
      const rows = levelConfig.value.rows;
      const cols = levelConfig.value.cols;
      const step = cellStep.value;
      const gap = tileGap.value;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          list.push(new SlotItem({
            key: `s_${r}_${c}`,
            left: c * step + gap,
            top: r * step + gap
          }));
        }
      }
      return list;
    });
    const renderTiles = common_vendor.computed(() => {
      const list = [];
      const g = grid.value;
      const rows = g.length;
      const cols = rows > 0 ? g[0].length : 0;
      const centerR = (rows - 1) / 2;
      const centerC = (cols - 1) / 2;
      const wave = rippleWaveStep.value;
      const step = cellStep.value;
      const gap = tileGap.value;
      const boardBricks = activeBoardBricks.value;
      const sel = selectedPos.value;
      const h = hintMove.value;
      const vMap = dragVisualMap.value;
      const wobType = wobbleTypeId.value;
      const wobDeg = wobbleAngle.value;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const typeId = g[r][c];
          if (typeId <= 0) {
            continue;
          }
          const visual = boardBricks[(typeId - 1) % boardBricks.length];
          let dx = 0;
          let dy = 0;
          const delta = vMap.get(`${r}_${c}`);
          if (delta != null) {
            dx = delta.dx;
            dy = delta.dy;
          }
          const dist = Math.sqrt((r - centerR) * (r - centerR) + (c - centerC) * (c - centerC));
          const ringIdx = Math.floor(dist * 1.1);
          let extraClass = "";
          let opacityVal = 1;
          let tileTransform = "scale(1) translateY(0px)";
          if (wave < ringIdx) {
            opacityVal = 0;
            tileTransform = "scale(0.12) translateY(20px)";
          } else if (wave == ringIdx) {
            opacityVal = 1;
            extraClass = "brick-wave-crest";
            tileTransform = "scale(1.22) translateY(-10px)";
          } else {
            if (wobType > 0 && typeId == wobType) {
              extraClass = "brick-wobble";
              tileTransform = `scale(1.1) rotate(${wobDeg}deg)`;
            } else if (sel != null && sel.row == r && sel.col == c) {
              extraClass = "brick-selected";
              tileTransform = "scale(1.08) translateY(-3px)";
            } else if (h != null && (h.from.row == r && h.from.col == c || h.to.row == r && h.to.col == c)) {
              extraClass = "brick-hint";
              tileTransform = "scale(1.06) translateY(-2px)";
            } else if (dx != 0 || dy != 0) {
              extraClass = "brick-dragging";
              tileTransform = "scale(1.04) translateY(-2px)";
            }
          }
          list.push(new RenderTile({
            key: `t_${r}_${c}`,
            row: r,
            col: c,
            left: c * step + gap + dx,
            top: r * step + gap + dy,
            icon: visual.icon,
            bg: visual.bg,
            border: "#1A1A1A",
            borderBottom: visual.border,
            extraClass,
            opacityVal,
            tileTransform
          }));
        }
      }
      return list;
    });
    function computeBoardMetrics() {
      try {
        const info = common_vendor.index.getWindowInfo();
        statusBarHeight.value = info.statusBarHeight > 0 ? info.statusBarHeight + 6 : 28;
        const availW = info.windowWidth - 22;
        const availH = info.windowHeight - statusBarHeight.value - 266;
        const maxStepByW = Math.floor((availW - tileGap.value) / levelConfig.value.cols);
        const maxStepByH = Math.floor((availH - tileGap.value) / levelConfig.value.rows);
        const best = Math.min(maxStepByW, maxStepByH, 38);
        cellStep.value = Math.max(22, best);
      } catch (e) {
        cellStep.value = 32;
      }
    }
    function stopWobbleTimer() {
      if (wobbleTimerId != 0) {
        clearTimeout(wobbleTimerId);
        wobbleTimerId = 0;
      }
    }
    function triggerSameTypeWobble(typeId) {
      stopWobbleTimer();
      try {
        common_vendor.index.vibrateShort({});
      } catch (e) {
      }
      utils_sound.playSfx("tap");
      const boardBricks = activeBoardBricks.value;
      const brick = boardBricks[(typeId - 1) % boardBricks.length];
      hintBanner.value = `👀 已摇摆高亮全盘【${brick.icon} ${brick.name}】！`;
      wobbleTypeId.value = typeId;
      const seq = [-15, 15, -12, 12, -7, 7, 0];
      let idx = 0;
      const stepNext = () => {
        if (idx < seq.length) {
          wobbleAngle.value = seq[idx];
          idx++;
          wobbleTimerId = setTimeout(stepNext, 75);
        } else {
          wobbleTypeId.value = 0;
          wobbleAngle.value = 0;
          wobbleTimerId = 0;
        }
      };
      stepNext();
    }
    function stopRippleTimer() {
      if (rippleTimerId != 0) {
        clearInterval(rippleTimerId);
        rippleTimerId = 0;
      }
    }
    function playCenterRippleIntro() {
      stopRippleTimer();
      rippleWaveStep.value = -2;
      const rows = levelConfig.value.rows;
      const cols = levelConfig.value.cols;
      const maxRing = Math.ceil(Math.sqrt(rows * rows + cols * cols) * 0.65) + 3;
      setTimeout(() => {
        utils_sound.playSfx("prop");
        rippleWaveStep.value = 0;
        rippleTimerId = setInterval(() => {
          rippleWaveStep.value += 1;
          if (rippleWaveStep.value >= maxRing) {
            stopRippleTimer();
          }
        }, 78);
      }, 120);
    }
    function triggerScreenShake(intense) {
      const amp = intense ? 5 : 3;
      shakeX.value = amp;
      shakeY.value = -amp + 1;
      setTimeout(() => {
        shakeX.value = -amp;
        shakeY.value = amp - 1;
      }, 40);
      setTimeout(() => {
        shakeX.value = Math.floor(amp / 2);
        shakeY.value = 0;
      }, 85);
      setTimeout(() => {
        shakeX.value = 0;
        shakeY.value = 0;
      }, 130);
    }
    function spawnMatchImpactFx(p1, p2, combo) {
      const step = cellStep.value;
      const gap = tileGap.value;
      const half = tileSize.value / 2;
      const coords = [p1, p2];
      const newRings = [];
      const newParticles = [];
      for (let i = 0; i < coords.length; i++) {
        const pos = coords[i];
        const left = pos.col * step + gap;
        const top_1 = pos.row * step + gap;
        const cx = left + half;
        const cy = top_1 + half;
        newRings.push(new BurstRing({
          id: fxSeed++,
          left,
          top: top_1,
          color: combo >= 2 ? "#FFD166" : "#FF4D6D",
          expanded: false
        }));
        const countPerTile = combo >= 2 ? 9 : 7;
        for (let k = 0; k < countPerTile; k++) {
          const angle = Math.PI * 2 * k / countPerTile + i * 0.4;
          const dist = (combo >= 2 ? 54 : 40) + k % 3 * 10;
          const pSize = k % 2 == 0 ? 9 : 6;
          newParticles.push(new FxParticle({
            id: fxSeed++,
            startX: cx - pSize / 2,
            startY: cy - pSize / 2,
            endX: cx + Math.cos(angle) * dist - pSize / 2,
            endY: cy + Math.sin(angle) * dist - pSize / 2,
            size: pSize,
            color: PARTICLE_COLORS[(k + combo + i * 2) % PARTICLE_COLORS.length],
            flying: false
          }));
        }
      }
      const midX = (p1.col + p2.col) / 2 * step + gap;
      const midY = (p1.row + p2.row) / 2 * step + gap;
      const hitText = combo >= 4 ? `👑 暴击 x${combo}!` : combo >= 2 ? `⚡ ${combo}连击!` : "💥 HIT!";
      const floatId = fxSeed++;
      const newFloat = new HitFloat({
        id: floatId,
        x: Math.max(8, Math.min(boardWidth.value - 90, midX - 18)),
        y: Math.max(12, midY),
        text: hitText,
        rising: false
      });
      burstRings.value = burstRings.value.concat(newRings);
      particles.value = particles.value.concat(newParticles);
      hitFloats.value = hitFloats.value.concat([newFloat]);
      setTimeout(() => {
        const rIds = /* @__PURE__ */ new Set();
        for (let i = 0; i < newRings.length; i++)
          rIds.add(newRings[i].id);
        const pIds = /* @__PURE__ */ new Set();
        for (let i = 0; i < newParticles.length; i++)
          pIds.add(newParticles[i].id);
        burstRings.value = burstRings.value.map((item) => {
          if (rIds.has(item.id)) {
            return new BurstRing({ id: item.id, left: item.left, top: item.top, color: item.color, expanded: true });
          }
          return item;
        });
        particles.value = particles.value.map((item) => {
          if (pIds.has(item.id)) {
            return new FxParticle({
              id: item.id,
              startX: item.startX,
              startY: item.startY,
              endX: item.endX,
              endY: item.endY,
              size: item.size,
              color: item.color,
              flying: true
            });
          }
          return item;
        });
        hitFloats.value = hitFloats.value.map((item) => {
          if (item.id == floatId) {
            return new HitFloat({ id: item.id, x: item.x, y: item.y, text: item.text, rising: true });
          }
          return item;
        });
      }, 20);
      setTimeout(() => {
        const rIds = /* @__PURE__ */ new Set();
        for (let i = 0; i < newRings.length; i++)
          rIds.add(newRings[i].id);
        const pIds = /* @__PURE__ */ new Set();
        for (let i = 0; i < newParticles.length; i++)
          pIds.add(newParticles[i].id);
        burstRings.value = burstRings.value.filter((item) => {
          return !rIds.has(item.id);
        });
        particles.value = particles.value.filter((item) => {
          return !pIds.has(item.id);
        });
        hitFloats.value = hitFloats.value.filter((item) => {
          return item.id != floatId;
        });
      }, 460);
    }
    function stopTimer() {
      if (timerId != 0) {
        clearInterval(timerId);
        timerId = 0;
      }
    }
    function startTimer(initialSec) {
      stopTimer();
      elapsedSec.value = initialSec;
      timerId = setInterval(() => {
        if (!isCleared.value && !showPraiseModal.value && !showLoadingOverlay.value) {
          elapsedSec.value += 1;
        }
      }, 1e3);
    }
    function persistCurrentProgress() {
      if (isCleared.value || utils_gameEngine.countRemainingTiles(grid.value) == 0) {
        utils_cloudService.clearGameProgress();
        return null;
      }
      utils_cloudService.saveGameProgress(new utils_cloudService.SavedGameState({
        mode: mode.value,
        level: level.value,
        grid: grid.value,
        steps: steps.value,
        elapsedSec: elapsedSec.value,
        savedAt: Date.now()
      }));
    }
    function initLevel(targetMode, targetLevel, customSeed, useLoading) {
      mode.value = targetMode;
      level.value = targetLevel;
      levelConfig.value = utils_gameEngine.getLevelConfig(targetMode, targetLevel);
      currentFloorBase.value = utils_cloudService.loadLocalRecords().length;
      computeBoardMetrics();
      const seed = customSeed > 0 ? customSeed : targetMode == "daily" ? utils_gameEngine.getTodaySeed(targetLevel) : targetLevel * 7919 + 1314;
      grid.value = utils_gameEngine.generateBoard(levelConfig.value, seed);
      undoStack.value = [];
      selectedPos.value = null;
      hintMove.value = null;
      hintBanner.value = "";
      steps.value = 0;
      comboCount.value = 0;
      comboBanner.value = "";
      isCleared.value = false;
      showVictoryModal.value = false;
      burstRings.value = [];
      particles.value = [];
      hitFloats.value = [];
      resetDragState();
      rippleWaveStep.value = -2;
      startTimer(0);
      if (useLoading) {
        showLoadingOverlay.value = true;
        if (loadingTimerId != 0)
          clearTimeout(loadingTimerId);
        loadingTimerId = setTimeout(() => {
          showLoadingOverlay.value = false;
          playCenterRippleIntro();
        }, 620);
      } else {
        showLoadingOverlay.value = false;
        playCenterRippleIntro();
      }
    }
    function restoreSavedLevel() {
      const saved = utils_cloudService.loadGameProgress();
      if (saved == null)
        return false;
      if (saved.grid.length != 14 || saved.grid.length > 0 && saved.grid[0].length != 10) {
        utils_cloudService.clearGameProgress();
        return false;
      }
      mode.value = saved.mode;
      level.value = saved.level;
      levelConfig.value = utils_gameEngine.getLevelConfig(saved.mode, saved.level);
      currentFloorBase.value = utils_cloudService.loadLocalRecords().length;
      computeBoardMetrics();
      grid.value = saved.grid;
      undoStack.value = [];
      selectedPos.value = null;
      hintMove.value = null;
      hintBanner.value = "";
      steps.value = saved.steps;
      comboCount.value = 0;
      comboBanner.value = "";
      isCleared.value = false;
      showVictoryModal.value = false;
      resetDragState();
      rippleWaveStep.value = -2;
      startTimer(saved.elapsedSec);
      showLoadingOverlay.value = true;
      if (loadingTimerId != 0)
        clearTimeout(loadingTimerId);
      loadingTimerId = setTimeout(() => {
        showLoadingOverlay.value = false;
        playCenterRippleIntro();
      }, 550);
      return true;
    }
    function resetDragState() {
      isDragging.value = false;
      dragStartRow.value = -1;
      dragStartCol.value = -1;
      dragLastDx.value = 0;
      dragLastDy.value = 0;
      dragLocked.value = false;
      activePlan.value = null;
      dragOffsetCells.value = 0;
      dragVisualMap.value = /* @__PURE__ */ new Map();
    }
    function pushUndoSnapshot() {
      undoStack.value.push(utils_gameEngine.cloneGrid(grid.value));
      if (undoStack.value.length > 30) {
        common_vendor.UTS.arrayShift(undoStack.value);
      }
    }
    function triggerMatchEffects(p1, p2) {
      utils_cloudService.addEliminatedBricks(2);
      try {
        common_vendor.index.vibrateShort({});
      } catch (e) {
      }
      const now = Date.now();
      if (now - lastMatchAt.value <= 4200) {
        comboCount.value += 1;
      } else {
        comboCount.value = 1;
      }
      lastMatchAt.value = now;
      utils_sound.playSfx(comboCount.value >= 2 ? "combo" : "match");
      triggerScreenShake(comboCount.value >= 2);
      spawnMatchImpactFx(p1, p2, comboCount.value);
      if (comboCount.value >= 2) {
        const idx = Math.min(utils_praiseValidator.COMBO_TEXTS.length - 1, comboCount.value - 2);
        comboBanner.value = `🔥 ${comboCount.value} 连击 · ${utils_praiseValidator.COMBO_TEXTS[idx]}`;
        if (comboTimerId != 0) {
          clearTimeout(comboTimerId);
        }
        comboTimerId = setTimeout(() => {
          comboBanner.value = "";
        }, 1800);
      }
    }
    function checkPostMoveState() {
      hintMove.value = null;
      hintBanner.value = "";
      selectedPos.value = null;
      const left = utils_gameEngine.countRemainingTiles(grid.value);
      if (left == 0) {
        utils_cloudService.clearGameProgress();
        handleVictory();
        return null;
      }
      persistCurrentProgress();
      const nextMove = utils_gameEngine.findAvailableMove(grid.value);
      if (nextMove == null) {
        common_vendor.index.showToast({
          title: "陷入死局啦，快用【洗牌】或【消一对】破局！",
          icon: "none",
          duration: 2400
        });
      }
    }
    function handleVictory() {
      return common_vendor.__awaiter(this, void 0, void 0, function* () {
        isCleared.value = true;
        stopTimer();
        utils_sound.playSfx("win");
        const deed = yield utils_cloudService.submitClearRecord(mode.value, level.value, steps.value, elapsedSec.value);
        earnedDeed.value = deed;
        currentFloorBase.value = deed.level;
        recordReward.value = utils_collection.claimNewRecordReward(deed.level);
        collectionState.value = utils_collection.loadCollectionState();
        const pool = victoryMessagesPool.value.length > 0 ? victoryMessagesPool.value : utils_praiseValidator.DEFAULT_VICTORY_MESSAGES;
        const pickIdx = Math.floor(Math.random() * pool.length);
        victoryLoveNote.value = pool[pickIdx];
        showVictoryModal.value = true;
      });
    }
    function onTileTouchStart(e, r, c) {
      if (isCleared.value || showPraiseModal.value || showVictoryModal.value || showLoadingOverlay.value) {
        return null;
      }
      if (e.touches.length == 0) {
        return null;
      }
      const t = e.touches[0];
      isDragging.value = true;
      dragStartRow.value = r;
      dragStartCol.value = c;
      dragStartX.value = t.clientX;
      dragStartY.value = t.clientY;
      dragLastDx.value = 0;
      dragLastDy.value = 0;
      dragLocked.value = false;
      activePlan.value = null;
      dragOffsetCells.value = 0;
      dragVisualMap.value = /* @__PURE__ */ new Map();
    }
    function onBoardTouchMove(e) {
      if (!isDragging.value || e.touches.length == 0) {
        return null;
      }
      const t = e.touches[0];
      const dx = t.clientX - dragStartX.value;
      const dy = t.clientY - dragStartY.value;
      dragLastDx.value = dx;
      dragLastDy.value = dy;
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);
      if (!dragLocked.value) {
        if (absX < 10 && absY < 10) {
          return null;
        }
        let dr = 0;
        let dc = 0;
        if (absX >= absY) {
          dc = dx > 0 ? 1 : -1;
        } else {
          dr = dy > 0 ? 1 : -1;
        }
        dragLocked.value = true;
        activePlan.value = utils_gameEngine.buildPushPlan(grid.value, dragStartRow.value, dragStartCol.value, dr, dc);
      }
      const plan = activePlan.value;
      if (plan == null) {
        return null;
      }
      if (plan.maxSteps <= 0) {
        dragOffsetCells.value = 0;
        const directPartner = utils_gameEngine.findDirectMatchInDirection(grid.value, dragStartRow.value, dragStartCol.value, plan.dr, plan.dc);
        const nextMap_1 = /* @__PURE__ */ new Map();
        if (directPartner != null) {
          const nudge = Math.min(8, Math.max(0, plan.dr != 0 ? dy * plan.dr : dx * plan.dc) * 0.35);
          nextMap_1.set(`${dragStartRow.value}_${dragStartCol.value}`, new DragDelta({
            dx: nudge * plan.dc,
            dy: nudge * plan.dr
          }));
        }
        dragVisualMap.value = nextMap_1;
        return null;
      }
      const rawPx = plan.dr != 0 ? dy * plan.dr : dx * plan.dc;
      const offsetCells = Math.max(0, Math.min(plan.maxSteps, rawPx / cellStep.value));
      dragOffsetCells.value = offsetCells;
      const offsets = utils_gameEngine.computePushVisualOffsets(plan, offsetCells);
      const nextMap = /* @__PURE__ */ new Map();
      for (let i = 0; i < offsets.length; i++) {
        const item = offsets[i];
        nextMap.set(`${item.row}_${item.col}`, new DragDelta({
          dx: item.deltaCells * plan.dc * cellStep.value,
          dy: item.deltaCells * plan.dr * cellStep.value
        }));
      }
      dragVisualMap.value = nextMap;
    }
    function handleTapTile(r, c) {
      if (r < 0 || c < 0 || grid.value[r][c] <= 0) {
        return null;
      }
      const now = Date.now();
      const isDoubleTap = lastTapRow.value == r && lastTapCol.value == c && now - lastTapAt.value <= 360;
      if (isDoubleTap) {
        lastTapAt.value = 0;
        lastTapRow.value = -1;
        lastTapCol.value = -1;
        const adj = utils_gameEngine.findAdjacentIdenticalNeighbor(grid.value, r, c);
        if (adj != null) {
          pushUndoSnapshot();
          const next = utils_gameEngine.cloneGrid(grid.value);
          next[r][c] = 0;
          next[adj.row][adj.col] = 0;
          grid.value = next;
          steps.value += 1;
          triggerMatchEffects(new utils_gameEngine.Pos({ row: r, col: c }), adj);
          checkPostMoveState();
          return null;
        }
        selectedPos.value = null;
        triggerSameTypeWobble(grid.value[r][c]);
        return null;
      }
      lastTapRow.value = r;
      lastTapCol.value = c;
      lastTapAt.value = now;
      const sel = selectedPos.value;
      if (sel == null) {
        utils_sound.playSfx("tap");
        selectedPos.value = { row: r, col: c };
        return null;
      }
      if (sel.row == r && sel.col == c) {
        utils_sound.playSfx("tap");
        selectedPos.value = null;
        return null;
      }
      if (utils_gameEngine.canDirectMatch(grid.value, sel.row, sel.col, r, c)) {
        pushUndoSnapshot();
        const next = utils_gameEngine.cloneGrid(grid.value);
        next[sel.row][sel.col] = 0;
        next[r][c] = 0;
        grid.value = next;
        steps.value += 1;
        triggerMatchEffects(sel, new utils_gameEngine.Pos({ row: r, col: c }));
        checkPostMoveState();
      } else {
        utils_sound.playSfx("tap");
        selectedPos.value = { row: r, col: c };
      }
    }
    function onBoardTouchEnd() {
      if (!isDragging.value) {
        return null;
      }
      const sr = dragStartRow.value;
      const sc = dragStartCol.value;
      const locked = dragLocked.value;
      const plan = activePlan.value;
      const offset = dragOffsetCells.value;
      const swipePx = plan != null ? plan.dr != 0 ? dragLastDy.value * plan.dr : dragLastDx.value * plan.dc : 0;
      resetDragState();
      if (!locked) {
        handleTapTile(sr, sc);
        return null;
      }
      if (plan == null) {
        return null;
      }
      const moveSteps = Math.round(offset);
      if (plan.maxSteps > 0 && moveSteps >= 1) {
        const sim = utils_gameEngine.simulateSlideMove(grid.value, plan, moveSteps);
        if (sim.matched && sim.partnerPos != null) {
          pushUndoSnapshot();
          sim.newGrid[sim.movedPos.row][sim.movedPos.col] = 0;
          sim.newGrid[sim.partnerPos.row][sim.partnerPos.col] = 0;
          grid.value = sim.newGrid;
          steps.value += 1;
          triggerMatchEffects(sim.movedPos, sim.partnerPos);
          checkPostMoveState();
          return null;
        }
      }
      if (swipePx >= 12) {
        const directPartner = utils_gameEngine.findDirectMatchInDirection(grid.value, sr, sc, plan.dr, plan.dc);
        if (directPartner != null) {
          pushUndoSnapshot();
          const next = utils_gameEngine.cloneGrid(grid.value);
          next[sr][sc] = 0;
          next[directPartner.row][directPartner.col] = 0;
          grid.value = next;
          steps.value += 1;
          triggerMatchEffects(new utils_gameEngine.Pos({ row: sr, col: sc }), directPartner);
          checkPostMoveState();
          return null;
        }
      }
      if (moveSteps >= 1) {
        utils_sound.playSfx("bounce");
        common_vendor.index.showToast({
          title: "滑过去没对齐相同砖块，弹回原位啦~",
          icon: "none",
          duration: 950
        });
      }
    }
    function getPropCount(key) {
      if (key == "undo")
        return propsInv.value.undo;
      if (key == "hint")
        return propsInv.value.hint;
      if (key == "shuffle")
        return propsInv.value.shuffle;
      if (key == "eliminate")
        return propsInv.value.eliminate;
      return 0;
    }
    function changePropCount(key, delta) {
      const next = new utils_cloudService.PropInventory({
        undo: propsInv.value.undo,
        hint: propsInv.value.hint,
        shuffle: propsInv.value.shuffle,
        eliminate: propsInv.value.eliminate
      });
      if (key == "undo")
        next.undo = Math.max(0, next.undo + delta);
      if (key == "hint")
        next.hint = Math.max(0, next.hint + delta);
      if (key == "shuffle")
        next.shuffle = Math.max(0, next.shuffle + delta);
      if (key == "eliminate")
        next.eliminate = Math.max(0, next.eliminate + delta);
      propsInv.value = next;
      utils_cloudService.saveProps(next);
    }
    function onPropTap(key) {
      if (isCleared.value) {
        return null;
      }
      if (key == "undo" && undoStack.value.length == 0) {
        common_vendor.index.showToast({ title: "还没有可以撤回的步骤哦", icon: "none" });
        return null;
      }
      if (getPropCount(key) > 0) {
        executeProp(key);
      } else {
        utils_sound.playSfx("tap");
        pendingPropKey.value = key;
        praiseInput.value = "";
        praiseError.value = "";
        showPraiseModal.value = true;
      }
    }
    function closePraiseModal() {
      showPraiseModal.value = false;
      pendingPropKey.value = "";
      praiseError.value = "";
    }
    function submitPraiseAndClaim() {
      return common_vendor.__awaiter(this, void 0, void 0, function* () {
        const lastText = utils_cloudService.getLastPraiseText();
        const check = utils_praiseValidator.validatePraise(praiseInput.value, lastText);
        if (!check.passed) {
          utils_sound.playSfx("bounce");
          praiseError.value = check.message;
          return Promise.resolve(null);
        }
        const key = pendingPropKey.value;
        const propName = utils_praiseValidator.getPropDisplayName(key);
        const cleanPraise = praiseInput.value.trim();
        changePropCount(key, 1);
        showPraiseModal.value = false;
        praiseError.value = "";
        common_vendor.index.showToast({
          title: check.message,
          icon: "none",
          duration: 1800
        });
        utils_cloudService.submitPraiseRecord(cleanPraise, key, propName, levelConfig.value.title);
        executeProp(key);
      });
    }
    function executeProp(key) {
      if (key == "undo") {
        if (undoStack.value.length == 0) {
          common_vendor.index.showToast({ title: "没有可撤回的步骤", icon: "none" });
          return null;
        }
        const prev = common_vendor.UTS.arrayPop(undoStack.value);
        if (prev != null) {
          utils_sound.playSfx("prop");
          changePropCount("undo", -1);
          grid.value = prev;
          selectedPos.value = null;
          hintMove.value = null;
          hintBanner.value = "";
          persistCurrentProgress();
          common_vendor.index.showToast({ title: "已撤回上一步 ↩️", icon: "none" });
        }
        return null;
      }
      if (key == "hint") {
        const move = utils_gameEngine.findAvailableMove(grid.value);
        if (move == null) {
          common_vendor.index.showToast({ title: "当前已无可行解，建议用【洗牌】哦", icon: "none" });
          return null;
        }
        utils_sound.playSfx("prop");
        changePropCount("hint", -1);
        hintMove.value = move;
        hintBanner.value = move.desc;
        return null;
      }
      if (key == "shuffle") {
        if (remainingCount.value <= 2) {
          common_vendor.index.showToast({ title: "只剩最后一对啦，直接消掉吧！", icon: "none" });
          return null;
        }
        changePropCount("shuffle", -1);
        pushUndoSnapshot();
        grid.value = utils_gameEngine.shuffleRemainingTiles(grid.value);
        selectedPos.value = null;
        hintMove.value = null;
        hintBanner.value = "";
        persistCurrentProgress();
        playCenterRippleIntro();
        common_vendor.index.showToast({ title: "3D 水波纹重新洗牌 🔀", icon: "none" });
        return null;
      }
      if (key == "eliminate") {
        const pair = utils_gameEngine.findAnyPair(grid.value);
        if (pair.length < 2) {
          return null;
        }
        changePropCount("eliminate", -1);
        pushUndoSnapshot();
        const next = utils_gameEngine.cloneGrid(grid.value);
        next[pair[0].row][pair[0].col] = 0;
        next[pair[1].row][pair[1].col] = 0;
        grid.value = next;
        steps.value += 1;
        triggerMatchEffects(pair[0], pair[1]);
        checkPostMoveState();
      }
    }
    function onToggleMute() {
      soundMuted.value = utils_sound.toggleSoundMute();
      if (!soundMuted.value) {
        utils_sound.playSfx("tap");
      }
      common_vendor.index.showToast({
        title: soundMuted.value ? "音效已静音 🔇" : "打击音效已开启 🔊",
        icon: "none",
        duration: 1e3
      });
    }
    function confirmRestart() {
      utils_sound.playSfx("tap");
      common_vendor.index.showModal(new common_vendor.UTSJSONObject({
        title: "重新开始本关？",
        content: "棋盘会重新全铺满并以 3D 水波纹展开，已领道具保留",
        confirmColor: "#10B981",
        success: (res) => {
          if (res.confirm) {
            utils_cloudService.clearGameProgress();
            const seed = mode.value == "daily" ? utils_gameEngine.getTodaySeed(level.value) : Date.now() % 1e6;
            initLevel(mode.value, level.value, seed, false);
          }
        }
      }));
    }
    function onVictoryNext() {
      utils_sound.playSfx("tap");
      if (mode.value == "daily" && level.value == 1) {
        initLevel("daily", 2, 0, true);
      } else if (mode.value == "daily") {
        initLevel("free", currentFloorBase.value + 1, 0, true);
      } else {
        initLevel("free", level.value + 1, 0, true);
      }
    }
    function goBack() {
      persistCurrentProgress();
      stopTimer();
      stopRippleTimer();
      common_vendor.index.navigateBack(new common_vendor.UTSJSONObject({
        fail: () => {
          common_vendor.index.reLaunch({ url: "/pages/index/index" });
        }
      }));
    }
    function loadCloudMessages() {
      return common_vendor.__awaiter(this, void 0, void 0, function* () {
        const s = yield utils_cloudService.fetchPlayerSummary();
        if (s.victoryMessages.length > 0) {
          victoryMessagesPool.value = s.victoryMessages;
        }
      });
    }
    common_vendor.onLoad((options) => {
      const resumeFlag = options["resume"];
      if (typeof resumeFlag == "string" && resumeFlag == "1") {
        if (restoreSavedLevel()) {
          loadCloudMessages();
          return null;
        }
      }
      const m = options["mode"];
      const lv = options["level"];
      const parsedMode = typeof m == "string" && m.length > 0 ? m : "free";
      let parsedLv = 1;
      if (typeof lv == "string" && lv.length > 0) {
        const n = parseInt(lv);
        if (!isNaN(n) && n >= 1) {
          parsedLv = n;
        }
      }
      initLevel(parsedMode, parsedLv, 0, true);
      loadCloudMessages();
    });
    common_vendor.onUnload(() => {
      persistCurrentProgress();
      stopTimer();
      stopRippleTimer();
      stopWobbleTimer();
      if (loadingTimerId != 0) {
        clearTimeout(loadingTimerId);
        loadingTimerId = 0;
      }
      if (comboTimerId != 0) {
        clearTimeout(comboTimerId);
        comboTimerId = 0;
      }
    });
    return (_ctx, _cache) => {
      "raw js";
      const __returned__ = common_vendor.e({
        a: statusBarHeight.value + "px",
        b: common_vendor.o(goBack, "60"),
        c: common_vendor.t(levelConfig.value.title),
        d: common_vendor.t(nextDeedPreview.value),
        e: common_vendor.t(remainingCount.value),
        f: common_vendor.t(steps.value),
        g: common_vendor.t(timeText.value),
        h: common_vendor.t(soundMuted.value ? "🔇" : "🔊"),
        i: common_vendor.o(onToggleMute, "34"),
        j: common_vendor.o(confirmRestart, "81"),
        k: comboBanner.value.length > 0
      }, comboBanner.value.length > 0 ? {
        l: common_vendor.t(comboBanner.value)
      } : hintBanner.value.length > 0 ? {
        n: common_vendor.t(hintBanner.value)
      } : {
        o: common_vendor.t(levelConfig.value.subtitle)
      }, {
        m: hintBanner.value.length > 0,
        p: common_vendor.f(slotList.value, (slot, k0, i0) => {
          return {
            a: slot.key,
            b: slot.left + "px",
            c: slot.top + "px"
          };
        }),
        q: tileSize.value + "px",
        r: tileSize.value + "px",
        s: activeWallpaper.value.slotBg,
        t: common_vendor.f(renderTiles.value, (tile, k0, i0) => {
          return {
            a: common_vendor.t(tile.icon),
            b: tile.key,
            c: common_vendor.n(tile.extraClass),
            d: tile.left + "px",
            e: tile.top + "px",
            f: tile.bg,
            g: tile.border,
            h: tile.borderBottom,
            i: tile.opacityVal,
            j: tile.tileTransform,
            k: common_vendor.o(($event) => {
              return onTileTouchStart($event, tile.row, tile.col);
            }, tile.key)
          };
        }),
        v: iconFontSize.value + "px",
        w: tileSize.value + "px",
        x: tileSize.value + "px",
        y: common_vendor.f(burstRings.value, (ring, k0, i0) => {
          return {
            a: ring.id,
            b: ring.left + "px",
            c: ring.top + "px",
            d: ring.color,
            e: ring.expanded ? 0 : 0.95,
            f: ring.expanded ? "scale(2.2)" : "scale(0.45)"
          };
        }),
        z: tileSize.value + "px",
        A: tileSize.value + "px",
        B: common_vendor.f(particles.value, (p, k0, i0) => {
          return {
            a: p.id,
            b: (p.flying ? p.endX : p.startX) + "px",
            c: (p.flying ? p.endY : p.startY) + "px",
            d: p.size + "px",
            e: p.size + "px",
            f: p.color,
            g: p.flying ? 0 : 1,
            h: p.flying ? "scale(0.2) rotate(180deg)" : "scale(1.2) rotate(0deg)"
          };
        }),
        C: common_vendor.f(hitFloats.value, (ft, k0, i0) => {
          return {
            a: common_vendor.t(ft.text),
            b: ft.id,
            c: ft.x + "px",
            d: (ft.rising ? ft.y - 36 : ft.y) + "px",
            e: ft.rising ? 0 : 1,
            f: ft.rising ? "scale(1.25)" : "scale(0.85)"
          };
        }),
        D: boardWidth.value + "px",
        E: boardHeight.value + "px",
        F: activeWallpaper.value.boardStageBg,
        G: common_vendor.o(onBoardTouchMove, "0f"),
        H: common_vendor.o(onBoardTouchEnd, "25"),
        I: common_vendor.o(onBoardTouchEnd, "3b"),
        J: activeWallpaper.value.boardFrameBg,
        K: "translate(" + shakeX.value + "px, " + shakeY.value + "px)",
        L: common_vendor.t(propsInv.value.undo > 0 ? "x" + propsInv.value.undo.toString() : "夸夸领"),
        M: common_vendor.n(propsInv.value.undo > 0 ? "prop-tag-has" : "prop-tag-praise"),
        N: common_vendor.o(($event) => {
          return onPropTap("undo");
        }, "6b"),
        O: common_vendor.t(propsInv.value.hint > 0 ? "x" + propsInv.value.hint.toString() : "夸夸领"),
        P: common_vendor.n(propsInv.value.hint > 0 ? "prop-tag-has" : "prop-tag-praise"),
        Q: common_vendor.o(($event) => {
          return onPropTap("hint");
        }, "bf"),
        R: common_vendor.t(propsInv.value.shuffle > 0 ? "x" + propsInv.value.shuffle.toString() : "夸夸领"),
        S: common_vendor.n(propsInv.value.shuffle > 0 ? "prop-tag-has" : "prop-tag-praise"),
        T: common_vendor.o(($event) => {
          return onPropTap("shuffle");
        }, "e1"),
        U: common_vendor.t(propsInv.value.eliminate > 0 ? "x" + propsInv.value.eliminate.toString() : "夸夸领"),
        V: common_vendor.n(propsInv.value.eliminate > 0 ? "prop-tag-has" : "prop-tag-praise"),
        W: common_vendor.o(($event) => {
          return onPropTap("eliminate");
        }, "eb"),
        X: showLoadingOverlay.value
      }, showLoadingOverlay.value ? {
        Y: common_vendor.f(20, (idx, k0, i0) => {
          return {
            a: idx
          };
        })
      } : {}, {
        Z: showPraiseModal.value
      }, showPraiseModal.value ? common_vendor.e({
        aa: common_vendor.t(pendingPropName.value),
        ab: praiseInput.value,
        ac: common_vendor.o(($event) => {
          return praiseInput.value = $event.detail.value;
        }, "3f"),
        ad: praiseError.value.length > 0
      }, praiseError.value.length > 0 ? {
        ae: common_vendor.t(praiseError.value)
      } : {}, {
        af: common_vendor.o(closePraiseModal, "3e"),
        ag: common_vendor.o(submitPraiseAndClaim, "89"),
        ah: common_vendor.o(() => {
        }, "79"),
        ai: common_vendor.o(closePraiseModal, "48")
      }) : {}, {
        aj: showVictoryModal.value
      }, showVictoryModal.value ? common_vendor.e({
        ak: common_vendor.t(timeText.value),
        al: common_vendor.t(steps.value),
        am: common_vendor.t(earnedDeed.value.badgeIcon),
        an: common_vendor.t(earnedDeed.value.tierName),
        ao: common_vendor.t(earnedDeed.value.certNo),
        ap: common_vendor.t(earnedDeed.value.fullAddress),
        aq: common_vendor.t(earnedDeed.value.layout),
        ar: common_vendor.t(earnedDeed.value.level),
        as: common_vendor.t(earnedDeed.value.valueText),
        at: recordReward.value != null && recordReward.value.isNewRecord
      }, recordReward.value != null && recordReward.value.isNewRecord ? common_vendor.e({
        av: recordReward.value.unlockedBrick != null
      }, recordReward.value.unlockedBrick != null ? {
        aw: common_vendor.t(recordReward.value.unlockedBrick.icon),
        ax: common_vendor.t(recordReward.value.unlockedBrick.name)
      } : {}, {
        ay: common_vendor.t(recordReward.value.totalFragments)
      }) : {}, {
        az: common_vendor.t(victoryLoveNote.value),
        aA: common_vendor.t(victoryNextBtnText.value),
        aB: common_vendor.o(onVictoryNext, "c1"),
        aC: common_vendor.o(goBack, "2e")
      }) : {}, {
        aD: common_vendor.sei(common_vendor.gei(_ctx, ""), "view"),
        aE: common_vendor.s({
          backgroundColor: activeWallpaper.value.pageBg
        }),
        aF: common_vendor.s({
          "--status-bar-height": `${_ctx.u_s_b_h}px`,
          "--uni-safe-area-inset-bottom": `${_ctx.u_s_a_i_b}px`
        }),
        aG: common_vendor.pvhc(_ctx.$scope.data.ahc)
      });
      return __returned__;
    };
  }
});
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/game/game.js.map
