"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_themes = require("../../utils/themes.js");
const utils_realEstate = require("../../utils/real-estate.js");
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
        if (focusedBuildingId.value.length == 0) {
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
          return goRecords("praises");
        }, "fe"),
        z: showResumeModal.value
      }, showResumeModal.value ? {
        A: common_vendor.o(($event) => {
          return showResumeModal.value = false;
        }, "bc"),
        B: common_vendor.o(onConfirmResume, "76"),
        C: common_vendor.o(onConfirmRestartFresh, "14"),
        D: common_vendor.o(() => {
        }, "49"),
        E: common_vendor.o(($event) => {
          return showResumeModal.value = false;
        }, "11")
      } : {}, {
        F: showThemeModal.value
      }, showThemeModal.value ? {
        G: common_vendor.o(($event) => {
          return showThemeModal.value = false;
        }, "a6"),
        H: common_vendor.f(themes.value, (item, k0, i0) => {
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
        I: common_vendor.t(soundMuted.value ? "🔇 打击音效：已关闭（点击开启）" : "🔊 打击音效：已开启（点击静音）"),
        J: common_vendor.o(onToggleSound, "00"),
        K: common_vendor.o(($event) => {
          return showThemeModal.value = false;
        }, "95"),
        L: common_vendor.o(() => {
        }, "00"),
        M: common_vendor.o(($event) => {
          return showThemeModal.value = false;
        }, "00")
      } : {}, {
        N: common_vendor.sei(common_vendor.gei(_ctx, ""), "view"),
        O: `${_ctx.u_s_b_h}px`,
        P: `${_ctx.u_s_a_i_b}px`,
        Q: common_vendor.pvhc(_ctx.$scope.data.ahc)
      });
      return __returned__;
    };
  }
});
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
