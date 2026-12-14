"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_realEstate = require("../../utils/real-estate.js");
const utils_cloudService = require("../../utils/cloud-service.js");
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "records",
  setup(__props) {
    const activeTab = common_vendor.ref("deeds");
    const summary = common_vendor.ref(utils_cloudService.buildLocalSummary());
    const praiseList = common_vendor.ref([]);
    const clearList = common_vendor.ref([]);
    const totalAssetText = common_vendor.computed(() => {
      return utils_realEstate.formatAssetValue(summary.value.totalAssetWan);
    });
    const nextDeed = common_vendor.computed(() => {
      return utils_realEstate.getPropertyDeedForLevel(summary.value.builtFloors + 1);
    });
    const deedList = common_vendor.computed(() => {
      const list = [];
      const count = summary.value.builtFloors;
      for (let lv = count; lv >= 1; lv--) {
        list.push(utils_realEstate.getPropertyDeedForLevel(lv));
      }
      return list;
    });
    function formatSec(sec) {
      return utils_cloudService.formatDuration(sec);
    }
    function formatTime(ts) {
      return utils_cloudService.formatTimestamp(ts);
    }
    function loadData() {
      return common_vendor.__awaiter(this, void 0, void 0, function* () {
        clearList.value = utils_cloudService.loadLocalRecords();
        summary.value = yield utils_cloudService.fetchPlayerSummary();
        praiseList.value = yield utils_cloudService.fetchPraiseList();
      });
    }
    common_vendor.onLoad((options) => {
      const tab = options["tab"];
      if (typeof tab == "string" && (tab == "deeds" || tab == "praises" || tab == "clears")) {
        activeTab.value = tab;
      }
    });
    common_vendor.onShow(() => {
      loadData();
    });
    return (_ctx, _cache) => {
      "raw js";
      const __returned__ = common_vendor.e({
        a: common_vendor.t(summary.value.builtFloors),
        b: common_vendor.t(totalAssetText.value),
        c: common_vendor.t(summary.value.totalPraises),
        d: common_vendor.n(activeTab.value == "deeds" ? "tab-text-active" : ""),
        e: common_vendor.n(activeTab.value == "deeds" ? "tab-active" : ""),
        f: common_vendor.o(($event) => {
          return activeTab.value = "deeds";
        }, "66"),
        g: common_vendor.n(activeTab.value == "praises" ? "tab-text-active" : ""),
        h: common_vendor.n(activeTab.value == "praises" ? "tab-active" : ""),
        i: common_vendor.o(($event) => {
          return activeTab.value = "praises";
        }, "dd"),
        j: common_vendor.n(activeTab.value == "clears" ? "tab-text-active" : ""),
        k: common_vendor.n(activeTab.value == "clears" ? "tab-active" : ""),
        l: common_vendor.o(($event) => {
          return activeTab.value = "clears";
        }, "4c"),
        m: activeTab.value == "deeds"
      }, activeTab.value == "deeds" ? common_vendor.e({
        n: common_vendor.t(nextDeed.value.level),
        o: common_vendor.t(nextDeed.value.fullAddress),
        p: common_vendor.t(nextDeed.value.layout),
        q: common_vendor.t(nextDeed.value.valueText),
        r: deedList.value.length == 0
      }, deedList.value.length == 0 ? {} : {}, {
        s: common_vendor.f(deedList.value, (deed, k0, i0) => {
          return {
            a: common_vendor.t(deed.level),
            b: common_vendor.t(deed.badgeIcon),
            c: common_vendor.t(deed.tierName),
            d: common_vendor.t(deed.certNo),
            e: common_vendor.t(deed.fullAddress),
            f: common_vendor.t(deed.layout),
            g: common_vendor.t(deed.valueText),
            h: deed.level
          };
        })
      }) : activeTab.value == "praises" ? common_vendor.e({
        v: praiseList.value.length == 0
      }, praiseList.value.length == 0 ? {} : {}, {
        w: common_vendor.f(praiseList.value, (item, k0, i0) => {
          return common_vendor.e({
            a: common_vendor.t(item.propName),
            b: common_vendor.t(formatTime(item.createdAt)),
            c: common_vendor.t(item.content),
            d: item.levelTitle.length > 0
          }, item.levelTitle.length > 0 ? {
            e: common_vendor.t(item.levelTitle)
          } : {}, {
            f: item.id
          });
        })
      }) : common_vendor.e({
        x: clearList.value.length == 0
      }, clearList.value.length == 0 ? {} : {}, {
        y: common_vendor.f(clearList.value, (rec, k0, i0) => {
          return {
            a: common_vendor.t(rec.floorNumber),
            b: common_vendor.t(rec.deedCity.length > 0 ? rec.deedCity : "砖块通关"),
            c: common_vendor.t(formatTime(rec.createdAt)),
            d: common_vendor.t(formatSec(rec.durationSec)),
            e: common_vendor.t(rec.steps),
            f: rec.id
          };
        })
      }), {
        t: activeTab.value == "praises",
        z: common_vendor.sei(common_vendor.gei(_ctx, ""), "view"),
        A: `${_ctx.u_s_b_h}px`,
        B: `${_ctx.u_s_a_i_b}px`,
        C: common_vendor.pvhc(_ctx.$scope.data.ahc)
      });
      return __returned__;
    };
  }
});
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/records/records.js.map
