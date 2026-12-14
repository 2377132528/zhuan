"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
if (!Math) {
  "./pages/index/index.js";
  "./pages/game/game.js";
  "./pages/records/records.js";
}
const _sfc_main = common_vendor.defineComponent({
  onLaunch: function() {
    common_vendor.index.__f__("log", "at App.uvue:4", "周宝的砖了个砖 启动啦 💕");
  },
  onShow: function() {
    common_vendor.index.__f__("log", "at App.uvue:7", "周宝回来玩游戏啦");
  },
  onHide: function() {
    common_vendor.index.__f__("log", "at App.uvue:10", "App Hide");
  }
});
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
