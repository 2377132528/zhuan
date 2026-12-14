"use strict";
const common_vendor = require("../common/vendor.js");
class TileVisual extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          icon: { type: String, optional: false },
          bg: { type: String, optional: false },
          border: { type: String, optional: false }
        };
      },
      name: "TileVisual"
    };
  }
  constructor(options, metadata = TileVisual.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.icon = this.__props__.icon;
    this.bg = this.__props__.bg;
    this.border = this.__props__.border;
    delete this.__props__;
  }
}
class BrickTheme extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          id: { type: String, optional: false },
          name: { type: String, optional: false },
          preview: { type: String, optional: false },
          tiles: { type: common_vendor.UTS.UTSType.withGenerics(Array, [TileVisual]), optional: false }
        };
      },
      name: "BrickTheme"
    };
  }
  constructor(options, metadata = BrickTheme.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.id = this.__props__.id;
    this.name = this.__props__.name;
    this.preview = this.__props__.preview;
    this.tiles = this.__props__.tiles;
    delete this.__props__;
  }
}
const BRICK_THEMES = [
  new BrickTheme({
    id: "fruit",
    name: "甜蜜水果",
    preview: "🍓",
    tiles: [
      new TileVisual({ icon: "🍓", bg: "#FFE8EE", border: "#FFB3C6" }),
      new TileVisual({ icon: "🍑", bg: "#FFEFE5", border: "#FFC2A3" }),
      new TileVisual({ icon: "🍋", bg: "#FFFBE0", border: "#F5DF7B" }),
      new TileVisual({ icon: "🥝", bg: "#ECF9E6", border: "#A7DF94" }),
      new TileVisual({ icon: "🍇", bg: "#F4ECFF", border: "#CDB2F8" }),
      new TileVisual({ icon: "🍊", bg: "#FFF1DE", border: "#FFBE76" }),
      new TileVisual({ icon: "🍉", bg: "#FFE8EC", border: "#FF9EB5" }),
      new TileVisual({ icon: "🍍", bg: "#FFF8D6", border: "#F6D55C" }),
      new TileVisual({ icon: "🍒", bg: "#FFE4E8", border: "#FF8DA1" }),
      new TileVisual({ icon: "🫐", bg: "#E8F0FF", border: "#A3C4FF" }),
      new TileVisual({ icon: "🍌", bg: "#FFFBE6", border: "#F7E08B" }),
      new TileVisual({ icon: "🍐", bg: "#F1FBE8", border: "#B9E69B" }),
      new TileVisual({ icon: "🥭", bg: "#FFF0DC", border: "#FFB76B" }),
      new TileVisual({ icon: "🥥", bg: "#F6F2EC", border: "#D7C6B3" }),
      new TileVisual({ icon: "🍎", bg: "#FFE6E6", border: "#FF9E9E" }),
      new TileVisual({ icon: "🍈", bg: "#E9FAEE", border: "#99E0B3" })
    ]
  }),
  new BrickTheme({
    id: "animal",
    name: "软萌动物",
    preview: "🐱",
    tiles: [
      new TileVisual({ icon: "🐱", bg: "#FFF1E2", border: "#FFC48C" }),
      new TileVisual({ icon: "🐶", bg: "#F7EFE6", border: "#D9BC9E" }),
      new TileVisual({ icon: "🐰", bg: "#FFEBF2", border: "#FFB5CF" }),
      new TileVisual({ icon: "🐼", bg: "#F2F4F7", border: "#C7CFD9" }),
      new TileVisual({ icon: "🦊", bg: "#FFEDE0", border: "#FFA973" }),
      new TileVisual({ icon: "🐨", bg: "#EEF2F7", border: "#B9C7D9" }),
      new TileVisual({ icon: "🐸", bg: "#E8F9EA", border: "#97DF9F" }),
      new TileVisual({ icon: "🐷", bg: "#FFE8F0", border: "#FFAEC9" }),
      new TileVisual({ icon: "🐥", bg: "#FFFADF", border: "#F6DC78" }),
      new TileVisual({ icon: "🦄", bg: "#F4ECFF", border: "#CFAEFB" }),
      new TileVisual({ icon: "🐯", bg: "#FFF2DC", border: "#FFC36B" }),
      new TileVisual({ icon: "🐮", bg: "#F4F4F4", border: "#CECECE" }),
      new TileVisual({ icon: "🐙", bg: "#FFE9EE", border: "#FFA2B8" }),
      new TileVisual({ icon: "🦋", bg: "#E6F4FF", border: "#94CEFF" }),
      new TileVisual({ icon: "🐝", bg: "#FFF8D8", border: "#F5D462" }),
      new TileVisual({ icon: "🐢", bg: "#E9F8EE", border: "#94DCAF" })
    ]
  }),
  new BrickTheme({
    id: "dessert",
    name: "甜品下午茶",
    preview: "🍰",
    tiles: [
      new TileVisual({ icon: "🍰", bg: "#FFEBF0", border: "#FFB3C6" }),
      new TileVisual({ icon: "🧁", bg: "#F6ECFF", border: "#D3B2FA" }),
      new TileVisual({ icon: "🍩", bg: "#FFEEE6", border: "#FFBAA0" }),
      new TileVisual({ icon: "🍪", bg: "#F9EFE2", border: "#DFBF95" }),
      new TileVisual({ icon: "🍫", bg: "#F2E7E1", border: "#C9A896" }),
      new TileVisual({ icon: "🍬", bg: "#E8F7FF", border: "#9CD8FA" }),
      new TileVisual({ icon: "🍭", bg: "#FFE8F3", border: "#FFA8D2" }),
      new TileVisual({ icon: "🍮", bg: "#FFF8DB", border: "#F5D66F" }),
      new TileVisual({ icon: "🍨", bg: "#FFF0F5", border: "#FFBCD3" }),
      new TileVisual({ icon: "🧋", bg: "#F7EDE2", border: "#D9B996" }),
      new TileVisual({ icon: "🥐", bg: "#FFF2DF", border: "#F8C684" }),
      new TileVisual({ icon: "🥞", bg: "#FFF4E0", border: "#F5CB86" }),
      new TileVisual({ icon: "🧇", bg: "#FBF0DC", border: "#E4C284" }),
      new TileVisual({ icon: "🍡", bg: "#EFF9EC", border: "#AEE0A3" }),
      new TileVisual({ icon: "🍦", bg: "#EAF5FF", border: "#A5D3FF" }),
      new TileVisual({ icon: "🥧", bg: "#FBECE2", border: "#E6B79A" })
    ]
  }),
  new BrickTheme({
    id: "classic",
    name: "经典国潮风",
    preview: "🀄",
    tiles: [
      new TileVisual({ icon: "🀄", bg: "#FFF0F0", border: "#F0A1A1" }),
      new TileVisual({ icon: "🧧", bg: "#FFE8E6", border: "#F59B95" }),
      new TileVisual({ icon: "🏮", bg: "#FFF1E5", border: "#F7B482" }),
      new TileVisual({ icon: "🎋", bg: "#EAF7EC", border: "#9BD6A4" }),
      new TileVisual({ icon: "🌸", bg: "#FFEBF2", border: "#F7B0C9" }),
      new TileVisual({ icon: "🌙", bg: "#EEF2FF", border: "#AABBF7" }),
      new TileVisual({ icon: "⭐", bg: "#FFF9DF", border: "#F2D672" }),
      new TileVisual({ icon: "💎", bg: "#E6F7FF", border: "#8FD4F5" }),
      new TileVisual({ icon: "🍀", bg: "#E9F8EE", border: "#94DBAC" }),
      new TileVisual({ icon: "🎀", bg: "#FFE9F0", border: "#F7A8C2" }),
      new TileVisual({ icon: "🔔", bg: "#FFF6DE", border: "#F0CE75" }),
      new TileVisual({ icon: "🎈", bg: "#FFEAE8", border: "#F5A29B" }),
      new TileVisual({ icon: "🎁", bg: "#F3ECFF", border: "#C7ACF7" }),
      new TileVisual({ icon: "👑", bg: "#FFF7D8", border: "#F0CC65" }),
      new TileVisual({ icon: "🧸", bg: "#F7EDE4", border: "#D9B99C" }),
      new TileVisual({ icon: "💌", bg: "#FFEBF0", border: "#F7A8BE" })
    ]
  })
];
const THEME_STORAGE_KEY = "zhoubao_selected_theme";
function getSavedThemeId() {
  try {
    const val = common_vendor.index.getStorageSync(THEME_STORAGE_KEY, true);
    if (typeof val == "string" && val.length > 0) {
      return val;
    }
  } catch (e) {
  }
  return "fruit";
}
function saveThemeId(themeId) {
  try {
    common_vendor.index.setStorageSync(THEME_STORAGE_KEY, themeId);
  } catch (e) {
  }
}
function getThemeById(themeId) {
  for (let i = 0; i < BRICK_THEMES.length; i++) {
    if (BRICK_THEMES[i].id == themeId) {
      return BRICK_THEMES[i];
    }
  }
  return BRICK_THEMES[0];
}
exports.BRICK_THEMES = BRICK_THEMES;
exports.getSavedThemeId = getSavedThemeId;
exports.getThemeById = getThemeById;
exports.saveThemeId = saveThemeId;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/themes.js.map
