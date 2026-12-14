"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_themes = require("../../utils/themes.js");
const utils_realEstate = require("../../utils/real-estate.js");
const utils_collection = require("../../utils/collection.js");
const utils_cloudService = require("../../utils/cloud-service.js");
const utils_sound = require("../../utils/sound.js");
class ProvinceBuilding extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          id: { type: String, optional: false },
          name: { type: String, optional: false },
          city: { type: String, optional: false },
          deedTip: { type: String, optional: false },
          rank: { type: Number, optional: false },
          row: { type: Number, optional: false },
          col: { type: Number, optional: false },
          heightPx: { type: Number, optional: false },
          styleClass: { type: String, optional: false },
          roofClass: { type: String, optional: false },
          winClass: { type: String, optional: false },
          windowCount: { type: Number, optional: false },
          baseBricks: { type: Number, optional: false }
        };
      },
      name: "ProvinceBuilding"
    };
  }
  constructor(options, metadata = ProvinceBuilding.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.id = this.__props__.id;
    this.name = this.__props__.name;
    this.city = this.__props__.city;
    this.deedTip = this.__props__.deedTip;
    this.rank = this.__props__.rank;
    this.row = this.__props__.row;
    this.col = this.__props__.col;
    this.heightPx = this.__props__.heightPx;
    this.styleClass = this.__props__.styleClass;
    this.roofClass = this.__props__.roofClass;
    this.winClass = this.__props__.winClass;
    this.windowCount = this.__props__.windowCount;
    this.baseBricks = this.__props__.baseBricks;
    delete this.__props__;
  }
}
class SlotDisplayItem extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          slotIndex: { type: Number, optional: false },
          brick: { type: "Unknown", optional: false }
        };
      },
      name: "SlotDisplayItem"
    };
  }
  constructor(options, metadata = SlotDisplayItem.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.slotIndex = this.__props__.slotIndex;
    this.brick = this.__props__.brick;
    delete this.__props__;
  }
}
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "index",
  setup(__props) {
    const PROVINCE_BUILDINGS = [
      new ProvinceBuilding(
        // Row 0（后排超高摩天大楼）
        { id: "gd", name: "广东", city: "深圳市", deedTip: "深圳湾壹号 368㎡", rank: 1, row: 0, col: 0, heightPx: 66, styleClass: "bld-tall", roofClass: "roof-teal", winClass: "win-cyan", windowCount: 8, baseBricks: 1280 }
      ),
      new ProvinceBuilding({ id: "sh", name: "上海", city: "陆家嘴", deedTip: "汤臣一品 434㎡", rank: 2, row: 0, col: 1, heightPx: 72, styleClass: "bld-tall", roofClass: "roof-teal", winClass: "win-cyan", windowCount: 8, baseBricks: 1160 }),
      new ProvinceBuilding({ id: "bj", name: "北京", city: "什刹海", deedTip: "紫禁四合院 580㎡", rank: 3, row: 0, col: 2, heightPx: 70, styleClass: "bld-tall", roofClass: "roof-teal", winClass: "win-cyan", windowCount: 8, baseBricks: 1080 }),
      new ProvinceBuilding({ id: "zj", name: "浙江", city: "杭州市", deedTip: "西湖桃源居 242㎡", rank: 4, row: 0, col: 3, heightPx: 64, styleClass: "bld-tall", roofClass: "roof-teal", winClass: "win-cyan", windowCount: 8, baseBricks: 960 }),
      new ProvinceBuilding(
        // Row 1
        { id: "js", name: "江苏", city: "苏州市", deedTip: "金鸡湖壹号 205㎡", rank: 5, row: 1, col: 0, heightPx: 58, styleClass: "bld-tall", roofClass: "roof-sky", winClass: "win-cyan", windowCount: 8, baseBricks: 880 }
      ),
      new ProvinceBuilding({ id: "sc", name: "四川", city: "成都市", deedTip: "太古里公馆 152㎡", rank: 6, row: 1, col: 1, heightPx: 62, styleClass: "bld-tall", roofClass: "roof-sky", winClass: "win-cyan", windowCount: 8, baseBricks: 820 }),
      new ProvinceBuilding({ id: "sd", name: "山东", city: "威海乳山", deedTip: "银滩海景房 98㎡", rank: 7, row: 1, col: 2, heightPx: 58, styleClass: "bld-tall", roofClass: "roof-sky", winClass: "win-cyan", windowCount: 8, baseBricks: 760 }),
      new ProvinceBuilding({ id: "hn", name: "湖南", city: "长沙市", deedTip: "橘子洲江岸 132㎡", rank: 8, row: 1, col: 3, heightPx: 56, styleClass: "bld-tall", roofClass: "roof-sky", winClass: "win-cyan", windowCount: 8, baseBricks: 720 }),
      new ProvinceBuilding(
        // Row 2（中排蓝灰质感写字楼）
        { id: "hb", name: "湖北", city: "武汉市", deedTip: "东湖畔美宅 136㎡", rank: 9, row: 2, col: 0, heightPx: 52, styleClass: "bld-mid", roofClass: "roof-slate", winClass: "win-blue", windowCount: 6, baseBricks: 640 }
      ),
      new ProvinceBuilding({ id: "cq", name: "重庆", city: "渝中区", deedTip: "来福士云端 176㎡", rank: 10, row: 2, col: 1, heightPx: 54, styleClass: "bld-mid", roofClass: "roof-slate", winClass: "win-blue", windowCount: 6, baseBricks: 610 }),
      new ProvinceBuilding({ id: "ah", name: "安徽", city: "合肥市", deedTip: "天鹅湖雅苑 124㎡", rank: 11, row: 2, col: 2, heightPx: 54, styleClass: "bld-mid", roofClass: "roof-slate", winClass: "win-blue", windowCount: 6, baseBricks: 580 }),
      new ProvinceBuilding({ id: "fj", name: "福建", city: "厦门市", deedTip: "鼓浪屿海景 148㎡", rank: 12, row: 2, col: 3, heightPx: 52, styleClass: "bld-mid", roofClass: "roof-slate", winClass: "win-blue", windowCount: 6, baseBricks: 540 }),
      new ProvinceBuilding(
        // Row 3
        { id: "sx", name: "陕西", city: "西安市", deedTip: "曲江池大平层 140㎡", rank: 13, row: 3, col: 0, heightPx: 48, styleClass: "bld-mid", roofClass: "roof-slate", winClass: "win-blue", windowCount: 6, baseBricks: 490 }
      ),
      new ProvinceBuilding({ id: "gz", name: "贵州", city: "贵阳市", deedTip: "观山湖悦府 115㎡", rank: 14, row: 3, col: 1, heightPx: 50, styleClass: "bld-mid", roofClass: "roof-slate", winClass: "win-blue", windowCount: 6, baseBricks: 450 }),
      new ProvinceBuilding({ id: "ln", name: "辽宁", city: "阜新市", deedTip: "幸福里公寓 68㎡", rank: 15, row: 3, col: 2, heightPx: 48, styleClass: "bld-mid", roofClass: "roof-slate", winClass: "win-blue", windowCount: 6, baseBricks: 410 }),
      new ProvinceBuilding({ id: "yn", name: "云南", city: "个旧市", deedTip: "翠湖雅筑 86㎡", rank: 16, row: 3, col: 3, heightPx: 48, styleClass: "bld-mid", roofClass: "roof-slate", winClass: "win-blue", windowCount: 6, baseBricks: 380 }),
      new ProvinceBuilding(
        // Row 4
        { id: "hlj", name: "黑龙江", city: "鹤岗市", deedTip: "阳光暖居 38㎡", rank: 17, row: 4, col: 0, heightPx: 44, styleClass: "bld-mid", roofClass: "roof-slate", winClass: "win-blue", windowCount: 6, baseBricks: 340 }
      ),
      new ProvinceBuilding({ id: "gs", name: "甘肃", city: "玉门市", deedTip: "丝路花苑 52㎡", rank: 18, row: 4, col: 1, heightPx: 44, styleClass: "bld-mid", roofClass: "roof-slate", winClass: "win-blue", windowCount: 6, baseBricks: 310 }),
      new ProvinceBuilding({ id: "xj", name: "新疆", city: "乌鲁木齐", deedTip: "天山雅居 110㎡", rank: 19, row: 4, col: 2, heightPx: 44, styleClass: "bld-mid", roofClass: "roof-slate", winClass: "win-blue", windowCount: 6, baseBricks: 280 }),
      new ProvinceBuilding({ id: "jl", name: "吉林", city: "长春市", deedTip: "净月潭花园 105㎡", rank: 20, row: 4, col: 3, heightPx: 44, styleClass: "bld-mid", roofClass: "roof-slate", winClass: "win-blue", windowCount: 6, baseBricks: 260 }),
      new ProvinceBuilding(
        // Row 5（前排红顶温馨小洋房，完美呼应图2）
        { id: "hk", name: "香港", city: "太平山顶", deedTip: "白加道庄园 760㎡", rank: 21, row: 5, col: 0, heightPx: 38, styleClass: "bld-house", roofClass: "roof-brown", winClass: "win-warm", windowCount: 4, baseBricks: 220 }
      ),
      new ProvinceBuilding({ id: "hi", name: "海南", city: "三亚市", deedTip: "亚龙湾海岛 1280㎡", rank: 22, row: 5, col: 1, heightPx: 38, styleClass: "bld-house", roofClass: "roof-brown", winClass: "win-warm", windowCount: 4, baseBricks: 190 }),
      new ProvinceBuilding({ id: "xz", name: "西藏", city: "拉萨市", deedTip: "布达拉日光居 95㎡", rank: 23, row: 5, col: 2, heightPx: 38, styleClass: "bld-house", roofClass: "roof-brown", winClass: "win-warm", windowCount: 4, baseBricks: 150 }),
      new ProvinceBuilding({ id: "tw", name: "台湾", city: "台北市", deedTip: "信义区云景 180㎡", rank: 24, row: 5, col: 3, heightPx: 38, styleClass: "bld-house", roofClass: "roof-brown", winClass: "win-warm", windowCount: 4, baseBricks: 120 })
    ];
    const statusBarHeight = common_vendor.ref(28);
    const summary = common_vendor.ref(utils_cloudService.buildLocalSummary());
    const totalBricks = common_vendor.ref(utils_cloudService.getTotalEliminatedBricks());
    const themes = common_vendor.ref(utils_themes.BRICK_THEMES);
    const selectedThemeId = common_vendor.ref(utils_themes.getSavedThemeId());
    const soundMuted = common_vendor.ref(utils_sound.isSoundMuted());
    const cityWaveRow = common_vendor.ref(0);
    let cityWaveTimerId = 0;
    const focusedBuildingId = common_vendor.ref("");
    const ownerCardVisible = common_vendor.ref(false);
    const showResumeModal = common_vendor.ref(false);
    const pendingStartMode = common_vendor.ref("free");
    const showThemeModal = common_vendor.ref(false);
    const showCollectionModal = common_vendor.ref(false);
    const colTab = common_vendor.ref("bricks");
    const collection = common_vendor.ref(utils_collection.loadCollectionState());
    const brickPage = common_vendor.ref(1);
    const wpPage = common_vendor.ref(1);
    const showBrickCatalogView = common_vendor.ref(false);
    const replacingSlotIndex = common_vendor.ref(-1);
    const allBrickCatalog = common_vendor.ref(utils_collection.ALL_BRICK_CATALOG);
    const allBricksCount = utils_collection.ALL_BRICK_CATALOG.length;
    const inspectingWallpaper = common_vendor.ref(null);
    const latestDeed = common_vendor.computed(() => {
      return utils_realEstate.getPropertyDeedForLevel(Math.max(1, summary.value.builtFloors));
    });
    const pagedBrickSlots = common_vendor.computed(() => {
      const list = [];
      const start = (brickPage.value - 1) * 12;
      const end = Math.min(24, start + 12);
      for (let i = start; i < end; i++) {
        const id = collection.value.activeSlots[i];
        list.push(new SlotDisplayItem({
          slotIndex: i,
          brick: utils_collection.getBrickById(id)
        }));
      }
      return list;
    });
    const pagedWallpapers = common_vendor.computed(() => {
      const list = [];
      const start = (wpPage.value - 1) * 4;
      const end = Math.min(utils_collection.WALLPAPER_CATALOG.length, start + 4);
      for (let i = start; i < end; i++) {
        list.push(utils_collection.WALLPAPER_CATALOG[i]);
      }
      return list;
    });
    const totalAssetText = common_vendor.computed(() => {
      return utils_realEstate.formatAssetValue(summary.value.totalAssetWan);
    });
    const focusedBuilding = common_vendor.computed(() => {
      if (focusedBuildingId.value.length == 0)
        return null;
      for (let i = 0; i < PROVINCE_BUILDINGS.length; i++) {
        if (PROVINCE_BUILDINGS[i].id == focusedBuildingId.value) {
          return PROVINCE_BUILDINGS[i];
        }
      }
      return null;
    });
    const cityCameraTransform = common_vendor.computed(() => {
      const b = focusedBuilding.value;
      if (b == null) {
        return "scale(1) translate(0px, 0px)";
      }
      const tx = Math.round((1.5 - b.col) * 86);
      const ty = Math.round((2.6 - b.row) * 72);
      return `scale(1.68) translate(${tx}px, ${ty}px)`;
    });
    function isRowFocused(row) {
      const b = focusedBuilding.value;
      return b != null && b.row == row;
    }
    function getBuildingsByRow(row) {
      const res = [];
      for (let i = 0; i < PROVINCE_BUILDINGS.length; i++) {
        if (PROVINCE_BUILDINGS[i].row == row) {
          res.push(PROVINCE_BUILDINGS[i]);
        }
      }
      return res;
    }
    function getBuildingWaveTransform(b) {
      if (focusedBuildingId.value.length > 0) {
        if (focusedBuildingId.value == b.id) {
          return "translateY(0px) scale(1.04)";
        }
        return "translateY(0px) scale(1)";
      }
      if (cityWaveRow.value == b.row) {
        return "translateY(-8px) scale(1.04)";
      }
      if (cityWaveRow.value == b.row + 1) {
        return "translateY(-3px) scale(1.01)";
      }
      return "translateY(0px) scale(1)";
    }
    function getUnlockedAvatarCount(b) {
      const unlocked = Math.min(9, Math.max(1, summary.value.builtFloors));
      return b.id.length > 0 ? unlocked : 1;
    }
    function startCityWave() {
      stopCityWave();
      cityWaveTimerId = setInterval(() => {
        if (focusedBuildingId.value.length == 0 && !showCollectionModal.value && inspectingWallpaper.value == null && !showResumeModal.value && !showThemeModal.value) {
          cityWaveRow.value = (cityWaveRow.value + 1) % 9;
        }
      }, 260);
    }
    function stopCityWave() {
      if (cityWaveTimerId != 0) {
        clearInterval(cityWaveTimerId);
        cityWaveTimerId = 0;
      }
    }
    function onTapBuilding(b) {
      utils_sound.playSfx("tap");
      if (focusedBuildingId.value == b.id) {
        ownerCardVisible.value = !ownerCardVisible.value;
      } else {
        focusedBuildingId.value = b.id;
        ownerCardVisible.value = false;
      }
    }
    function onTapOwnerAvatar(b, slot) {
      utils_sound.playSfx("prop");
      focusedBuildingId.value = b.id;
      if (slot <= getUnlockedAvatarCount(b)) {
        ownerCardVisible.value = true;
      } else {
        common_vendor.index.showToast({
          title: "再多盖几层楼，把整栋楼都住满周宝吧 💕",
          icon: "none"
        });
      }
    }
    function onTapResetCenter() {
      utils_sound.playSfx("tap");
      focusedBuildingId.value = "";
      ownerCardVisible.value = false;
    }
    function onTapWhereAmI() {
      utils_sound.playSfx("prop");
      const curLv = Math.max(1, summary.value.builtFloors);
      const deed = utils_realEstate.getPropertyDeedForLevel(curLv);
      let targetId = "hlj";
      for (let i = 0; i < PROVINCE_BUILDINGS.length; i++) {
        if (deed.province.indexOf(PROVINCE_BUILDINGS[i].name) >= 0) {
          targetId = PROVINCE_BUILDINGS[i].id;
          break;
        }
      }
      focusedBuildingId.value = targetId;
      ownerCardVisible.value = true;
    }
    function handleStartMode(targetMode) {
      utils_sound.playSfx("tap");
      pendingStartMode.value = targetMode;
      const saved = utils_cloudService.loadGameProgress();
      if (saved != null) {
        showResumeModal.value = true;
        return null;
      }
      launchFreshGame(targetMode);
    }
    function launchFreshGame(targetMode) {
      const lv = targetMode == "daily" ? summary.value.daily1ClearedToday ? 2 : 1 : summary.value.freeMaxLevel;
      common_vendor.index.navigateTo({
        url: `/pages/game/game?mode=${targetMode}&level=${lv}`
      });
    }
    function onConfirmResume() {
      utils_sound.playSfx("tap");
      showResumeModal.value = false;
      common_vendor.index.navigateTo({
        url: "/pages/game/game?resume=1"
      });
    }
    function onConfirmRestartFresh() {
      utils_sound.playSfx("tap");
      showResumeModal.value = false;
      utils_cloudService.clearGameProgress();
      launchFreshGame(pendingStartMode.value);
    }
    function selectTheme(id) {
      utils_sound.playSfx("tap");
      selectedThemeId.value = id;
      utils_themes.saveThemeId(id);
    }
    function onToggleSound() {
      soundMuted.value = utils_sound.toggleSoundMute();
      if (!soundMuted.value) {
        utils_sound.playSfx("tap");
      }
    }
    function openCollectionModal(tab) {
      utils_sound.playSfx("tap");
      collection.value = utils_collection.loadCollectionState();
      colTab.value = tab;
      showBrickCatalogView.value = false;
      replacingSlotIndex.value = -1;
      showCollectionModal.value = true;
    }
    function closeCollectionModal() {
      utils_sound.playSfx("tap");
      showCollectionModal.value = false;
      showBrickCatalogView.value = false;
      replacingSlotIndex.value = -1;
    }
    function switchColTab(tab) {
      utils_sound.playSfx("tap");
      colTab.value = tab;
      showBrickCatalogView.value = false;
      replacingSlotIndex.value = -1;
    }
    function isBrickUnlocked(id) {
      return collection.value.unlockedBrickIds.indexOf(id) >= 0;
    }
    function openReplacePicker(slotIndex) {
      utils_sound.playSfx("tap");
      replacingSlotIndex.value = slotIndex;
      showBrickCatalogView.value = true;
    }
    function openFullCatalog() {
      utils_sound.playSfx("tap");
      replacingSlotIndex.value = -1;
      showBrickCatalogView.value = true;
    }
    function exitBrickCatalog() {
      utils_sound.playSfx("tap");
      showBrickCatalogView.value = false;
      replacingSlotIndex.value = -1;
    }
    function onTapCatalogBrick(bk) {
      if (!isBrickUnlocked(bk.id)) {
        utils_sound.playSfx("bounce");
        common_vendor.index.showToast({
          title: "刷新最高层数纪录即可解锁新砖块哦！",
          icon: "none"
        });
        return null;
      }
      if (replacingSlotIndex.value >= 0) {
        utils_sound.playSfx("prop");
        collection.value = utils_collection.replaceBrickSlot(replacingSlotIndex.value, bk.id);
        showBrickCatalogView.value = false;
        replacingSlotIndex.value = -1;
        common_vendor.index.showToast({
          title: `已更换为【${bk.icon} ${bk.name}】`,
          icon: "none"
        });
      } else {
        utils_sound.playSfx("tap");
        common_vendor.index.showToast({
          title: `${bk.icon} ${bk.name}（已收集，点槽位“更换”即可装备）`,
          icon: "none"
        });
      }
    }
    function onToggleCustomInTower() {
      utils_sound.playSfx("tap");
      collection.value = utils_collection.toggleUseCustomBricks();
    }
    function onResetDefaultBricks() {
      utils_sound.playSfx("prop");
      collection.value = utils_collection.resetBrickSlotsToDefault();
      common_vendor.index.showToast({
        title: "已一键恢复全部默认砖块 ✨",
        icon: "none"
      });
    }
    function prevBrickPage() {
      utils_sound.playSfx("tap");
      brickPage.value = brickPage.value <= 1 ? 2 : 1;
    }
    function nextBrickPage() {
      utils_sound.playSfx("tap");
      brickPage.value = brickPage.value >= 2 ? 1 : 2;
    }
    function isWallpaperUnlocked(id) {
      return collection.value.unlockedWallpaperIds.indexOf(id) >= 0;
    }
    function isWpPieceLit(id, slotIdx) {
      if (isWallpaperUnlocked(id)) {
        return true;
      }
      const pieces = collection.value.wallpaperPieces;
      return pieces != null && pieces.indexOf(`${id}_${slotIdx}`) >= 0;
    }
    function getWpLitCount(id) {
      if (isWallpaperUnlocked(id)) {
        return 9;
      }
      const pieces = collection.value.wallpaperPieces;
      if (pieces == null)
        return 0;
      let count = 0;
      for (let i = 0; i < 9; i++) {
        if (pieces.indexOf(`${id}_${i}`) >= 0) {
          count++;
        }
      }
      return count;
    }
    function onTapWallpaper(wp) {
      utils_sound.playSfx("tap");
      inspectingWallpaper.value = wp;
    }
    function closeWallpaperDetail() {
      utils_sound.playSfx("tap");
      inspectingWallpaper.value = null;
    }
    function onTapPuzzlePiece(wp, slotIdx) {
      if (isWpPieceLit(wp.id, slotIdx)) {
        utils_sound.playSfx("tap");
        return null;
      }
      if (collection.value.wallpaperFragments <= 0) {
        utils_sound.playSfx("bounce");
        common_vendor.index.showToast({
          title: "暂无可用碎片，刷新最高层数纪录即可获得哦！",
          icon: "none"
        });
        return null;
      }
      const nextState = utils_collection.loadCollectionState();
      const key = `${wp.id}_${slotIdx}`;
      if (nextState.wallpaperPieces.indexOf(key) < 0) {
        nextState.wallpaperFragments = Math.max(0, nextState.wallpaperFragments - 1);
        nextState.wallpaperPieces.push(key);
      }
      let litNow = 0;
      for (let i = 0; i < 9; i++) {
        if (nextState.wallpaperPieces.indexOf(`${wp.id}_${i}`) >= 0) {
          litNow++;
        }
      }
      const justUnlocked = litNow >= 9 && nextState.unlockedWallpaperIds.indexOf(wp.id) < 0;
      if (justUnlocked) {
        nextState.unlockedWallpaperIds.push(wp.id);
        nextState.activeWallpaperId = wp.id;
      }
      utils_collection.saveCollectionState(nextState);
      collection.value = nextState;
      if (justUnlocked) {
        utils_sound.playSfx("win");
        common_vendor.index.showToast({
          title: `🎉 集齐 9/9！已解锁并启用【${wp.name}】`,
          icon: "none"
        });
      } else {
        utils_sound.playSfx("prop");
        common_vendor.index.showToast({
          title: `✨ 点亮第 ${slotIdx + 1} 块碎片！（${litNow}/9）`,
          icon: "none"
        });
      }
    }
    function onAutoLightNextPiece(wp) {
      for (let i = 0; i < 9; i++) {
        if (!isWpPieceLit(wp.id, i)) {
          onTapPuzzlePiece(wp, i);
          return null;
        }
      }
    }
    function onUseInspectedWallpaper(wp) {
      utils_sound.playSfx("prop");
      collection.value = utils_collection.selectActiveWallpaper(wp.id);
      common_vendor.index.showToast({
        title: `已切换棋盘壁纸：${wp.name} ✨`,
        icon: "none"
      });
    }
    function prevWpPage() {
      utils_sound.playSfx("tap");
      wpPage.value = wpPage.value <= 1 ? 2 : 1;
    }
    function nextWpPage() {
      utils_sound.playSfx("tap");
      wpPage.value = wpPage.value >= 2 ? 1 : 2;
    }
    function goRecordsFromModal(tab) {
      showCollectionModal.value = false;
      goRecords(tab);
    }
    function goRecords(tab) {
      utils_sound.playSfx("tap");
      common_vendor.index.navigateTo({
        url: `/pages/records/records?tab=${tab}`
      });
    }
    function initWindowMetrics() {
      try {
        const info = common_vendor.index.getWindowInfo();
        if (info.statusBarHeight > 0) {
          statusBarHeight.value = info.statusBarHeight + 6;
        }
      } catch (e) {
        statusBarHeight.value = 28;
      }
    }
    function refreshData() {
      return common_vendor.__awaiter(this, void 0, void 0, function* () {
        summary.value = utils_cloudService.buildLocalSummary();
        const rawBricks = utils_cloudService.getTotalEliminatedBricks();
        totalBricks.value = Math.max(rawBricks, summary.value.builtFloors * 36);
        const latest = yield utils_cloudService.fetchPlayerSummary();
        summary.value = latest;
        totalBricks.value = Math.max(rawBricks, latest.builtFloors * 36);
      });
    }
    initWindowMetrics();
    common_vendor.onShow(() => {
      selectedThemeId.value = utils_themes.getSavedThemeId();
      soundMuted.value = utils_sound.isSoundMuted();
      collection.value = utils_collection.loadCollectionState();
      refreshData();
      startCityWave();
    });
    common_vendor.onHide(() => {
      stopCityWave();
    });
    common_vendor.onUnload(() => {
      stopCityWave();
    });
    return (_ctx, _cache) => {
      "raw js";
      const __returned__ = common_vendor.e({
        a: statusBarHeight.value + "px",
        b: common_vendor.o(($event) => {
          return showThemeModal.value = true;
        }, "33"),
        c: common_vendor.t(totalBricks.value),
        d: common_vendor.t(summary.value.builtFloors),
        e: common_vendor.o(($event) => {
          return goRecords("deeds");
        }, "b5"),
        f: common_vendor.f(6, (rowIdx, k0, i0) => {
          return {
            a: common_vendor.f(getBuildingsByRow(rowIdx - 1), (b, k1, i1) => {
              return common_vendor.e({
                a: focusedBuildingId.value == b.id
              }, focusedBuildingId.value == b.id ? {
                b: common_vendor.t(b.name),
                c: common_vendor.t(totalBricks.value)
              } : {
                d: common_vendor.t(b.name)
              }, {
                e: common_vendor.n(b.roofClass),
                f: focusedBuildingId.value == b.id
              }, focusedBuildingId.value == b.id ? {
                g: common_vendor.f(9, (slot, k2, i2) => {
                  return {
                    a: common_vendor.t(slot <= getUnlockedAvatarCount(b) ? "👸🏻" : "👤"),
                    b: slot,
                    c: common_vendor.n(slot <= getUnlockedAvatarCount(b) ? "avatar-slot-active" : ""),
                    d: common_vendor.o(($event) => {
                      return onTapOwnerAvatar(b, slot);
                    }, slot)
                  };
                })
              } : {
                h: common_vendor.f(b.windowCount, (w, k2, i2) => {
                  return {
                    a: w
                  };
                }),
                i: common_vendor.n(b.winClass)
              }, {
                j: common_vendor.n(b.styleClass),
                k: (focusedBuildingId.value == b.id ? 74 : b.heightPx) + "px",
                l: b.id,
                m: common_vendor.n(focusedBuildingId.value == b.id ? "building-wrap-focused" : ""),
                n: getBuildingWaveTransform(b),
                o: common_vendor.o(($event) => {
                  return onTapBuilding(b);
                }, b.id)
              });
            }),
            b: rowIdx,
            c: common_vendor.n(isRowFocused(rowIdx - 1) ? "city-row-focused" : "")
          };
        }),
        g: cityCameraTransform.value,
        h: ownerCardVisible.value && focusedBuilding.value != null
      }, ownerCardVisible.value && focusedBuilding.value != null ? {
        i: common_vendor.t(focusedBuilding.value.name),
        j: common_vendor.t(focusedBuilding.value.city),
        k: common_vendor.t(totalBricks.value),
        l: common_vendor.t(focusedBuilding.value.deedTip),
        m: common_vendor.o(() => {
        }, "63"),
        n: common_vendor.o(($event) => {
          return ownerCardVisible.value = false;
        }, "0a")
      } : {}, {
        o: common_vendor.t(summary.value.freeMaxLevel),
        p: common_vendor.t(totalAssetText.value),
        q: common_vendor.o(($event) => {
          return handleStartMode("free");
        }, "db"),
        r: common_vendor.o(onTapWhereAmI, "c7"),
        s: common_vendor.t(summary.value.builtFloors),
        t: common_vendor.o(($event) => {
          return handleStartMode("free");
        }, "1d"),
        v: common_vendor.o(onTapResetCenter, "71"),
        w: common_vendor.o(($event) => {
          return goRecords("deeds");
        }, "e7"),
        x: common_vendor.o(($event) => {
          return handleStartMode("daily");
        }, "8f"),
        y: common_vendor.o(($event) => {
          return openCollectionModal("bricks");
        }, "5e"),
        z: showResumeModal.value
      }, showResumeModal.value ? {
        A: common_vendor.o(($event) => {
          return showResumeModal.value = false;
        }, "8b"),
        B: common_vendor.o(onConfirmResume, "29"),
        C: common_vendor.o(onConfirmRestartFresh, "89"),
        D: common_vendor.o(() => {
        }, "aa"),
        E: common_vendor.o(($event) => {
          return showResumeModal.value = false;
        }, "7e")
      } : {}, {
        F: showCollectionModal.value
      }, showCollectionModal.value ? common_vendor.e({
        G: common_vendor.n(colTab.value == "property" ? "col-tab-active" : ""),
        H: common_vendor.o(($event) => {
          return switchColTab("property");
        }, "5c"),
        I: common_vendor.n(colTab.value == "bricks" ? "col-tab-active" : ""),
        J: common_vendor.o(($event) => {
          return switchColTab("bricks");
        }, "fa"),
        K: common_vendor.n(colTab.value == "wallpaper" ? "col-tab-active" : ""),
        L: common_vendor.o(($event) => {
          return switchColTab("wallpaper");
        }, "4d"),
        M: common_vendor.o(closeCollectionModal, "cf"),
        N: colTab.value == "property"
      }, colTab.value == "property" ? {
        O: common_vendor.t(summary.value.builtFloors),
        P: common_vendor.t(totalAssetText.value),
        Q: common_vendor.t(summary.value.builtFloors > 0 ? "当前最高房产证" : "下一本待领房产证"),
        R: common_vendor.t(latestDeed.value.fullAddress),
        S: common_vendor.t(latestDeed.value.layout),
        T: common_vendor.t(latestDeed.value.valueText),
        U: common_vendor.o(($event) => {
          return goRecordsFromModal("deeds");
        }, "ba"),
        V: common_vendor.o(($event) => {
          return goRecordsFromModal("praises");
        }, "7c")
      } : colTab.value == "bricks" ? common_vendor.e({
        X: showBrickCatalogView.value
      }, showBrickCatalogView.value ? {
        Y: common_vendor.t(replacingSlotIndex.value >= 0 ? `为第 ${replacingSlotIndex.value + 1} 格选择新砖块` : `砖块图鉴 (${collection.value.unlockedBrickIds.length}/${common_vendor.unref(allBricksCount)})`),
        Z: common_vendor.o(exitBrickCatalog, "fb"),
        aa: common_vendor.f(allBrickCatalog.value, (bk, k0, i0) => {
          return {
            a: common_vendor.t(isBrickUnlocked(bk.id) ? bk.icon : "🔒"),
            b: common_vendor.t(isBrickUnlocked(bk.id) ? bk.name : "破纪录解锁"),
            c: bk.id,
            d: common_vendor.n(isBrickUnlocked(bk.id) ? "" : "cat-brick-locked"),
            e: isBrickUnlocked(bk.id) ? bk.bg : "#E2E8F0",
            f: common_vendor.o(($event) => {
              return onTapCatalogBrick(bk);
            }, bk.id)
          };
        })
      } : {
        ab: common_vendor.f(pagedBrickSlots.value, (slotItem, k0, i0) => {
          return {
            a: common_vendor.t(slotItem.brick.icon),
            b: slotItem.brick.bg,
            c: slotItem.brick.border,
            d: common_vendor.o(($event) => {
              return openReplacePicker(slotItem.slotIndex);
            }, slotItem.slotIndex),
            e: slotItem.slotIndex
          };
        }),
        ac: common_vendor.t(collection.value.useCustomInTower ? "✓" : ""),
        ad: common_vendor.n(collection.value.useCustomInTower ? "check-box-on" : ""),
        ae: common_vendor.o(onToggleCustomInTower, "5d"),
        af: common_vendor.o(prevBrickPage, "18"),
        ag: common_vendor.t(brickPage.value),
        ah: common_vendor.o(nextBrickPage, "70"),
        ai: common_vendor.t(collection.value.unlockedBrickIds.length),
        aj: common_vendor.t(common_vendor.unref(allBricksCount)),
        ak: common_vendor.o(onResetDefaultBricks, "c2"),
        al: common_vendor.o(openFullCatalog, "75")
      }) : {
        am: common_vendor.t(collection.value.wallpaperFragments),
        an: common_vendor.f(pagedWallpapers.value, (wp, k0, i0) => {
          return common_vendor.e({
            a: common_vendor.t(wp.name),
            b: common_vendor.t(wp.previewEmoji),
            c: wp.pageBg,
            d: isWallpaperUnlocked(wp.id)
          }, isWallpaperUnlocked(wp.id) ? {
            e: common_vendor.t(collection.value.activeWallpaperId == wp.id ? "✅ 使用中" : "点击使用"),
            f: common_vendor.n(collection.value.activeWallpaperId == wp.id ? "wp-status-using" : "")
          } : {
            g: common_vendor.t(getWpLitCount(wp.id))
          }, {
            h: wp.id,
            i: common_vendor.n(collection.value.activeWallpaperId == wp.id ? "wp-card-active" : ""),
            j: common_vendor.o(($event) => {
              return onTapWallpaper(wp);
            }, wp.id)
          });
        }),
        ao: common_vendor.o(prevWpPage, "ca"),
        ap: common_vendor.t(wpPage.value),
        aq: common_vendor.o(nextWpPage, "b7"),
        ar: common_vendor.o(closeCollectionModal, "38")
      }, {
        W: colTab.value == "bricks",
        as: common_vendor.o(() => {
        }, "bb"),
        at: common_vendor.o(closeCollectionModal, "19")
      }) : {}, {
        av: inspectingWallpaper.value != null
      }, inspectingWallpaper.value != null ? common_vendor.e({
        aw: common_vendor.t(inspectingWallpaper.value.name),
        ax: common_vendor.o(closeWallpaperDetail, "0d"),
        ay: Math.round(getWpLitCount(inspectingWallpaper.value.id) / 9 * 100) + "%",
        az: common_vendor.t(getWpLitCount(inspectingWallpaper.value.id)),
        aA: common_vendor.f(9, (idx, k0, i0) => {
          return common_vendor.e({
            a: isWpPieceLit(inspectingWallpaper.value.id, idx - 1)
          }, isWpPieceLit(inspectingWallpaper.value.id, idx - 1) ? {
            b: common_vendor.t(inspectingWallpaper.value.pieceIcons[idx - 1])
          } : {}, {
            c: idx,
            d: common_vendor.n(isWpPieceLit(inspectingWallpaper.value.id, idx - 1) ? "wp-puzzle-lit" : ""),
            e: isWpPieceLit(inspectingWallpaper.value.id, idx - 1) ? inspectingWallpaper.value.pageBg : "#D1D5DB",
            f: common_vendor.o(($event) => {
              return onTapPuzzlePiece(inspectingWallpaper.value, idx - 1);
            }, idx)
          });
        }),
        aB: isWallpaperUnlocked(inspectingWallpaper.value.id)
      }, isWallpaperUnlocked(inspectingWallpaper.value.id) ? {
        aC: common_vendor.t(collection.value.activeWallpaperId == inspectingWallpaper.value.id ? "✅ 当前棋盘正在使用此壁纸" : "✨ 立即替换棋盘背景"),
        aD: common_vendor.n(collection.value.activeWallpaperId == inspectingWallpaper.value.id ? "wp-detail-btn-done" : "wp-detail-btn-use"),
        aE: common_vendor.o(($event) => {
          return onUseInspectedWallpaper(inspectingWallpaper.value);
        }, "ec")
      } : collection.value.wallpaperFragments > 0 ? {
        aG: common_vendor.t(collection.value.wallpaperFragments),
        aH: common_vendor.o(($event) => {
          return onAutoLightNextPiece(inspectingWallpaper.value);
        }, "7b")
      } : {}, {
        aF: collection.value.wallpaperFragments > 0,
        aI: common_vendor.o(() => {
        }, "fd"),
        aJ: common_vendor.o(closeWallpaperDetail, "00")
      }) : {}, {
        aK: showThemeModal.value
      }, showThemeModal.value ? {
        aL: common_vendor.o(($event) => {
          return showThemeModal.value = false;
        }, "6f"),
        aM: common_vendor.f(themes.value, (item, k0, i0) => {
          return {
            a: common_vendor.t(item.preview),
            b: common_vendor.t(item.name),
            c: item.id,
            d: common_vendor.n(selectedThemeId.value == item.id ? "theme-opt-active" : ""),
            e: common_vendor.o(($event) => {
              return selectTheme(item.id);
            }, item.id)
          };
        }),
        aN: common_vendor.t(soundMuted.value ? "🔇 打击音效：已关闭（点击开启）" : "🔊 打击音效：已开启（点击静音）"),
        aO: common_vendor.o(onToggleSound, "5f"),
        aP: common_vendor.o(($event) => {
          return showThemeModal.value = false;
        }, "f0"),
        aQ: common_vendor.o(() => {
        }, "5f"),
        aR: common_vendor.o(($event) => {
          return showThemeModal.value = false;
        }, "39")
      } : {}, {
        aS: common_vendor.sei(common_vendor.gei(_ctx, ""), "view"),
        aT: `${_ctx.u_s_b_h}px`,
        aU: `${_ctx.u_s_a_i_b}px`,
        aV: common_vendor.pvhc(_ctx.$scope.data.ahc)
      });
      return __returned__;
    };
  }
});
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
