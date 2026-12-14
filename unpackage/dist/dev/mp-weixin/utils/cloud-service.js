"use strict";
const common_vendor = require("../common/vendor.js");
const utils_praiseValidator = require("./praise-validator.js");
const utils_gameEngine = require("./game-engine.js");
const utils_realEstate = require("./real-estate.js");
let PropInventory$1 = class PropInventory extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          undo: { type: Number, optional: false },
          hint: { type: Number, optional: false },
          shuffle: { type: Number, optional: false },
          eliminate: { type: Number, optional: false }
        };
      },
      name: "PropInventory"
    };
  }
  constructor(options, metadata = PropInventory.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.undo = this.__props__.undo;
    this.hint = this.__props__.hint;
    this.shuffle = this.__props__.shuffle;
    this.eliminate = this.__props__.eliminate;
    delete this.__props__;
  }
};
let ClearRecord$1 = class ClearRecord extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          id: { type: String, optional: false },
          mode: { type: String, optional: false },
          level: { type: Number, optional: false },
          floorNumber: { type: Number, optional: false },
          deedCity: { type: String, optional: false },
          deedCommunity: { type: String, optional: false },
          deedLayout: { type: String, optional: false },
          deedValueText: { type: String, optional: false },
          dateStr: { type: String, optional: false },
          steps: { type: Number, optional: false },
          durationSec: { type: Number, optional: false },
          createdAt: { type: Number, optional: false }
        };
      },
      name: "ClearRecord"
    };
  }
  constructor(options, metadata = ClearRecord.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.id = this.__props__.id;
    this.mode = this.__props__.mode;
    this.level = this.__props__.level;
    this.floorNumber = this.__props__.floorNumber;
    this.deedCity = this.__props__.deedCity;
    this.deedCommunity = this.__props__.deedCommunity;
    this.deedLayout = this.__props__.deedLayout;
    this.deedValueText = this.__props__.deedValueText;
    this.dateStr = this.__props__.dateStr;
    this.steps = this.__props__.steps;
    this.durationSec = this.__props__.durationSec;
    this.createdAt = this.__props__.createdAt;
    delete this.__props__;
  }
};
let PraiseRecord$1 = class PraiseRecord extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          id: { type: String, optional: false },
          content: { type: String, optional: false },
          propKey: { type: String, optional: false },
          propName: { type: String, optional: false },
          levelTitle: { type: String, optional: false },
          createdAt: { type: Number, optional: false }
        };
      },
      name: "PraiseRecord"
    };
  }
  constructor(options, metadata = PraiseRecord.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.id = this.__props__.id;
    this.content = this.__props__.content;
    this.propKey = this.__props__.propKey;
    this.propName = this.__props__.propName;
    this.levelTitle = this.__props__.levelTitle;
    this.createdAt = this.__props__.createdAt;
    delete this.__props__;
  }
};
let PlayerSummary$1 = class PlayerSummary extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          totalClears: { type: Number, optional: false },
          builtFloors: { type: Number, optional: false },
          totalAssetWan: { type: Number, optional: false },
          daily1ClearedToday: { type: Boolean, optional: false },
          daily2ClearedToday: { type: Boolean, optional: false },
          freeMaxLevel: { type: Number, optional: false },
          bestDaily2Sec: { type: Number, optional: false },
          totalPraises: { type: Number, optional: false },
          cloudConnected: { type: Boolean, optional: false },
          victoryMessages: { type: common_vendor.UTS.UTSType.withGenerics(Array, [String]), optional: false }
        };
      },
      name: "PlayerSummary"
    };
  }
  constructor(options, metadata = PlayerSummary.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.totalClears = this.__props__.totalClears;
    this.builtFloors = this.__props__.builtFloors;
    this.totalAssetWan = this.__props__.totalAssetWan;
    this.daily1ClearedToday = this.__props__.daily1ClearedToday;
    this.daily2ClearedToday = this.__props__.daily2ClearedToday;
    this.freeMaxLevel = this.__props__.freeMaxLevel;
    this.bestDaily2Sec = this.__props__.bestDaily2Sec;
    this.totalPraises = this.__props__.totalPraises;
    this.cloudConnected = this.__props__.cloudConnected;
    this.victoryMessages = this.__props__.victoryMessages;
    delete this.__props__;
  }
};
let SavedGameState$1 = class SavedGameState extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          mode: { type: String, optional: false },
          level: { type: Number, optional: false },
          grid: { type: common_vendor.UTS.UTSType.withGenerics(Array, [common_vendor.UTS.UTSType.withGenerics(Array, [Number])]), optional: false },
          steps: { type: Number, optional: false },
          elapsedSec: { type: Number, optional: false },
          savedAt: { type: Number, optional: false }
        };
      },
      name: "SavedGameState"
    };
  }
  constructor(options, metadata = SavedGameState.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.mode = this.__props__.mode;
    this.level = this.__props__.level;
    this.grid = this.__props__.grid;
    this.steps = this.__props__.steps;
    this.elapsedSec = this.__props__.elapsedSec;
    this.savedAt = this.__props__.savedAt;
    delete this.__props__;
  }
};
const KEY_PROPS = "zhoubao_props_v1";
const KEY_RECORDS = "zhoubao_records_v1";
const KEY_PRAISES = "zhoubao_praises_v1";
const KEY_FREE_LEVEL = "zhoubao_free_max_level_v1";
const KEY_LAST_PRAISE = "zhoubao_last_praise_v1";
const KEY_SAVED_GAME = "zhoubao_saved_game_v1";
const KEY_TOTAL_BRICKS = "zhoubao_total_bricks_v1";
function loadProps() {
  var _a, _b, _c, _d;
  try {
    const raw = common_vendor.index.getStorageSync(KEY_PROPS, true);
    if (typeof raw == "string" && raw.length > 0) {
      const parsed = common_vendor.UTS.JSON.parse(raw);
      return new PropInventory$1({
        undo: (_a = parsed.getNumber("undo")) !== null && _a !== void 0 ? _a : 0,
        hint: (_b = parsed.getNumber("hint")) !== null && _b !== void 0 ? _b : 0,
        shuffle: (_c = parsed.getNumber("shuffle")) !== null && _c !== void 0 ? _c : 0,
        eliminate: (_d = parsed.getNumber("eliminate")) !== null && _d !== void 0 ? _d : 0
      });
    }
  } catch (e) {
  }
  return new PropInventory$1({
    undo: 0,
    hint: 0,
    shuffle: 0,
    eliminate: 0
  });
}
function saveProps(props) {
  try {
    common_vendor.index.setStorageSync(KEY_PROPS, common_vendor.UTS.JSON.stringify(props));
  } catch (e) {
  }
}
function getLastPraiseText() {
  try {
    const raw = common_vendor.index.getStorageSync(KEY_LAST_PRAISE, true);
    if (typeof raw == "string") {
      return raw;
    }
  } catch (e) {
  }
  return "";
}
function saveLastPraiseText(text) {
  try {
    common_vendor.index.setStorageSync(KEY_LAST_PRAISE, text);
  } catch (e) {
  }
}
function loadLocalRecords() {
  var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
  const list = [];
  try {
    const raw = common_vendor.index.getStorageSync(KEY_RECORDS, true);
    if (typeof raw == "string" && raw.length > 0) {
      const arr = common_vendor.UTS.JSON.parse(raw);
      for (let i = 0; i < arr.length; i++) {
        const item = arr[i];
        list.push(new ClearRecord$1({
          id: (_a = item.getString("id")) !== null && _a !== void 0 ? _a : "",
          mode: (_b = item.getString("mode")) !== null && _b !== void 0 ? _b : "free",
          level: (_c = item.getNumber("level")) !== null && _c !== void 0 ? _c : 1,
          floorNumber: (_d = item.getNumber("floorNumber")) !== null && _d !== void 0 ? _d : arr.length - i,
          deedCity: (_e = item.getString("deedCity")) !== null && _e !== void 0 ? _e : "",
          deedCommunity: (_f = item.getString("deedCommunity")) !== null && _f !== void 0 ? _f : "",
          deedLayout: (_g = item.getString("deedLayout")) !== null && _g !== void 0 ? _g : "",
          deedValueText: (_h = item.getString("deedValueText")) !== null && _h !== void 0 ? _h : "",
          dateStr: (_j = item.getString("dateStr")) !== null && _j !== void 0 ? _j : "",
          steps: (_k = item.getNumber("steps")) !== null && _k !== void 0 ? _k : 0,
          durationSec: (_l = item.getNumber("durationSec")) !== null && _l !== void 0 ? _l : 0,
          createdAt: (_m = item.getNumber("createdAt")) !== null && _m !== void 0 ? _m : 0
        }));
      }
    }
  } catch (e) {
  }
  return list;
}
function saveLocalRecords(list) {
  try {
    common_vendor.index.setStorageSync(KEY_RECORDS, common_vendor.UTS.JSON.stringify(list));
  } catch (e) {
  }
}
function loadLocalPraises() {
  var _a, _b, _c, _d, _e, _f;
  const list = [];
  try {
    const raw = common_vendor.index.getStorageSync(KEY_PRAISES, true);
    if (typeof raw == "string" && raw.length > 0) {
      const arr = common_vendor.UTS.JSON.parse(raw);
      for (let i = 0; i < arr.length; i++) {
        const item = arr[i];
        list.push(new PraiseRecord$1({
          id: (_a = item.getString("id")) !== null && _a !== void 0 ? _a : "",
          content: (_b = item.getString("content")) !== null && _b !== void 0 ? _b : "",
          propKey: (_c = item.getString("propKey")) !== null && _c !== void 0 ? _c : "",
          propName: (_d = item.getString("propName")) !== null && _d !== void 0 ? _d : "",
          levelTitle: (_e = item.getString("levelTitle")) !== null && _e !== void 0 ? _e : "",
          createdAt: (_f = item.getNumber("createdAt")) !== null && _f !== void 0 ? _f : 0
        }));
      }
    }
  } catch (e) {
  }
  return list;
}
function saveLocalPraises(list) {
  try {
    common_vendor.index.setStorageSync(KEY_PRAISES, common_vendor.UTS.JSON.stringify(list));
  } catch (e) {
  }
}
function getLocalFreeMaxLevel() {
  try {
    const val = common_vendor.index.getStorageSync(KEY_FREE_LEVEL, true);
    if (typeof val == "number" && val >= 1) {
      return val;
    }
  } catch (e) {
  }
  return 1;
}
function setLocalFreeMaxLevel(lv) {
  const cur = getLocalFreeMaxLevel();
  if (lv > cur) {
    try {
      common_vendor.index.setStorageSync(KEY_FREE_LEVEL, lv);
    } catch (e) {
    }
  }
}
function buildLocalSummary() {
  const today = utils_gameEngine.getTodayDateStr();
  const records = loadLocalRecords();
  const praises = loadLocalPraises();
  let d1 = false;
  let d2 = false;
  let bestD2 = 0;
  for (let i = 0; i < records.length; i++) {
    const rec = records[i];
    if (rec.mode == "daily" && rec.dateStr == today) {
      if (rec.level == 1)
        d1 = true;
      if (rec.level == 2)
        d2 = true;
    }
    if (rec.mode == "daily" && rec.level == 2 && rec.durationSec > 0) {
      if (bestD2 == 0 || rec.durationSec < bestD2) {
        bestD2 = rec.durationSec;
      }
    }
  }
  const builtFloors = records.length;
  return new PlayerSummary$1({
    totalClears: records.length,
    builtFloors,
    totalAssetWan: utils_realEstate.computeTotalAssetWan(builtFloors),
    daily1ClearedToday: d1,
    daily2ClearedToday: d2,
    freeMaxLevel: getLocalFreeMaxLevel(),
    bestDaily2Sec: bestD2,
    totalPraises: praises.length,
    cloudConnected: false,
    victoryMessages: utils_praiseValidator.DEFAULT_VICTORY_MESSAGES
  });
}
function fetchPlayerSummary() {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  return common_vendor.__awaiter(this, void 0, void 0, function* () {
    const localSummary = buildLocalSummary();
    try {
      const cloudObj = common_vendor.Xs.importObject("zhoubao-game", new common_vendor.UTSJSONObject({
        customUI: true
      }), true);
      const today = utils_gameEngine.getTodayDateStr();
      const res = yield cloudObj.getSummary(today);
      if (res != null && ((_a = res.getNumber("errCode")) !== null && _a !== void 0 ? _a : -1) == 0) {
        const data = res.getJSON("data");
        if (data != null) {
          const cloudMessages = [];
          const rawMsgs = data.getArray("victoryMessages");
          if (rawMsgs != null && rawMsgs.length > 0) {
            for (let i = 0; i < rawMsgs.length; i++) {
              const m = rawMsgs[i];
              if (typeof m == "string" && m.length > 0) {
                cloudMessages.push(m);
              }
            }
          }
          const mergedClears = Math.max(localSummary.totalClears, (_b = data.getNumber("totalClears")) !== null && _b !== void 0 ? _b : 0);
          return {
            totalClears: mergedClears,
            builtFloors: mergedClears,
            totalAssetWan: utils_realEstate.computeTotalAssetWan(mergedClears),
            daily1ClearedToday: localSummary.daily1ClearedToday || ((_c = data.getBoolean("daily1ClearedToday")) !== null && _c !== void 0 ? _c : false),
            daily2ClearedToday: localSummary.daily2ClearedToday || ((_d = data.getBoolean("daily2ClearedToday")) !== null && _d !== void 0 ? _d : false),
            freeMaxLevel: Math.max(localSummary.freeMaxLevel, (_e = data.getNumber("freeMaxLevel")) !== null && _e !== void 0 ? _e : 1),
            bestDaily2Sec: ((_f = data.getNumber("bestDaily2Sec")) !== null && _f !== void 0 ? _f : 0) > 0 ? (_g = data.getNumber("bestDaily2Sec")) !== null && _g !== void 0 ? _g : 0 : localSummary.bestDaily2Sec,
            totalPraises: Math.max(localSummary.totalPraises, (_h = data.getNumber("totalPraises")) !== null && _h !== void 0 ? _h : 0),
            cloudConnected: true,
            victoryMessages: cloudMessages.length > 0 ? cloudMessages : utils_praiseValidator.DEFAULT_VICTORY_MESSAGES
          };
        }
      }
    } catch (e) {
      common_vendor.index.__f__("log", "at utils/cloud-service.uts:295", "uniCloud 暂未连接，使用本地数据模式:", e);
    }
    return localSummary;
  });
}
function submitClearRecord(mode, level, steps, durationSec) {
  return common_vendor.__awaiter(this, void 0, void 0, function* () {
    const today = utils_gameEngine.getTodayDateStr();
    const now = Date.now();
    const list = loadLocalRecords();
    const nextFloor = list.length + 1;
    const deed = utils_realEstate.getPropertyDeedForLevel(nextFloor);
    const record = new ClearRecord$1({
      id: `rec_${now}`,
      mode,
      level,
      floorNumber: nextFloor,
      deedCity: `${deed.province}·${deed.city}`,
      deedCommunity: deed.community,
      deedLayout: deed.layout,
      deedValueText: deed.valueText,
      dateStr: today,
      steps,
      durationSec,
      createdAt: now
    });
    list.unshift(record);
    if (list.length > 300) {
      list.splice(300);
    }
    saveLocalRecords(list);
    if (mode == "free") {
      setLocalFreeMaxLevel(level + 1);
    }
    try {
      const cloudObj = common_vendor.Xs.importObject("zhoubao-game", new common_vendor.UTSJSONObject({
        customUI: true
      }), true);
      yield cloudObj.saveClearRecord(new common_vendor.UTSJSONObject({
        mode,
        level,
        floorNumber: nextFloor,
        deedCity: `${deed.province}·${deed.city}`,
        deedCommunity: deed.community,
        deedLayout: deed.layout,
        deedValueWan: deed.valueWan,
        dateStr: today,
        steps,
        durationSec
      }));
    } catch (e) {
      common_vendor.index.__f__("log", "at utils/cloud-service.uts:352", "通关记录已保存本地，云端同步跳过:", e);
    }
    return deed;
  });
}
function submitPraiseRecord(content, propKey, propName, levelTitle) {
  return common_vendor.__awaiter(this, void 0, void 0, function* () {
    const now = Date.now();
    const rec = new PraiseRecord$1({
      id: `praise_${now}`,
      content,
      propKey,
      propName,
      levelTitle,
      createdAt: now
    });
    const list = loadLocalPraises();
    list.unshift(rec);
    if (list.length > 200) {
      list.splice(200);
    }
    saveLocalPraises(list);
    saveLastPraiseText(content);
    try {
      const cloudObj = common_vendor.Xs.importObject("zhoubao-game", new common_vendor.UTSJSONObject({
        customUI: true
      }), true);
      yield cloudObj.savePraise(new common_vendor.UTSJSONObject({
        content,
        propKey,
        propName,
        levelTitle
      }));
    } catch (e) {
      common_vendor.index.__f__("log", "at utils/cloud-service.uts:390", "夸夸已保存本地，云端同步跳过:", e);
    }
  });
}
function fetchPraiseList() {
  var _a, _b, _c, _d, _e, _f, _g;
  return common_vendor.__awaiter(this, void 0, void 0, function* () {
    const localList = loadLocalPraises();
    try {
      const cloudObj = common_vendor.Xs.importObject("zhoubao-game", new common_vendor.UTSJSONObject({
        customUI: true
      }), true);
      const res = yield cloudObj.getPraiseList(50);
      if (res != null && ((_a = res.getNumber("errCode")) !== null && _a !== void 0 ? _a : -1) == 0) {
        const arr = res.getArray("data");
        if (arr != null && arr.length > 0) {
          const cloudList = [];
          for (let i = 0; i < arr.length; i++) {
            const item = arr[i];
            cloudList.push(new PraiseRecord$1({
              id: (_b = item.getString("_id")) !== null && _b !== void 0 ? _b : `c_${i}`,
              content: (_c = item.getString("content")) !== null && _c !== void 0 ? _c : "",
              propKey: (_d = item.getString("propKey")) !== null && _d !== void 0 ? _d : "",
              propName: (_e = item.getString("propName")) !== null && _e !== void 0 ? _e : "",
              levelTitle: (_f = item.getString("levelTitle")) !== null && _f !== void 0 ? _f : "",
              createdAt: (_g = item.getNumber("createdAt")) !== null && _g !== void 0 ? _g : 0
            }));
          }
          return cloudList;
        }
      }
    } catch (e) {
      common_vendor.index.__f__("log", "at utils/cloud-service.uts:423", "拉取云端夸夸失败，展示本地纪念册:", e);
    }
    return localList;
  });
}
function saveGameProgress(state) {
  try {
    common_vendor.index.setStorageSync(KEY_SAVED_GAME, common_vendor.UTS.JSON.stringify(state));
  } catch (e) {
  }
}
function clearGameProgress() {
  try {
    common_vendor.index.removeStorageSync(KEY_SAVED_GAME);
  } catch (e) {
  }
}
function loadGameProgress() {
  var _a, _b, _c, _d, _e;
  try {
    const raw = common_vendor.index.getStorageSync(KEY_SAVED_GAME, true);
    if (typeof raw == "string" && raw.length > 0) {
      const obj = common_vendor.UTS.JSON.parse(raw);
      const rawGrid = obj.getArray("grid");
      if (rawGrid == null || rawGrid.length == 0) {
        return null;
      }
      const parsedGrid = [];
      for (let r = 0; r < rawGrid.length; r++) {
        const rawRow = rawGrid[r];
        const row = [];
        for (let c = 0; c < rawRow.length; c++) {
          row.push(Number(rawRow[c]));
        }
        parsedGrid.push(row);
      }
      return {
        mode: (_a = obj.getString("mode")) !== null && _a !== void 0 ? _a : "free",
        level: (_b = obj.getNumber("level")) !== null && _b !== void 0 ? _b : 1,
        grid: parsedGrid,
        steps: (_c = obj.getNumber("steps")) !== null && _c !== void 0 ? _c : 0,
        elapsedSec: (_d = obj.getNumber("elapsedSec")) !== null && _d !== void 0 ? _d : 0,
        savedAt: (_e = obj.getNumber("savedAt")) !== null && _e !== void 0 ? _e : 0
      };
    }
  } catch (e) {
  }
  return null;
}
function getTotalEliminatedBricks() {
  try {
    const val = common_vendor.index.getStorageSync(KEY_TOTAL_BRICKS, true);
    if (typeof val == "number" && val > 0) {
      return val;
    }
  } catch (e) {
  }
  return 0;
}
function addEliminatedBricks(count) {
  const next = getTotalEliminatedBricks() + count;
  try {
    common_vendor.index.setStorageSync(KEY_TOTAL_BRICKS, next);
  } catch (e) {
  }
}
function formatDuration(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  const mStr = m < 10 ? "0" + m.toString() : m.toString();
  const sStr = s < 10 ? "0" + s.toString() : s.toString();
  return `${mStr}:${sStr}`;
}
function formatTimestamp(ts) {
  if (ts <= 0)
    return "";
  const d = new Date(ts);
  const y = d.getFullYear();
  const mo = d.getMonth() + 1;
  const da = d.getDate();
  const h = d.getHours();
  const mi = d.getMinutes();
  const pad = (n) => {
    return n < 10 ? "0" + n.toString() : n.toString();
  };
  return `${y}-${pad(mo)}-${pad(da)} ${pad(h)}:${pad(mi)}`;
}
class PropInventory2 extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          undo: { type: Number, optional: false },
          hint: { type: Number, optional: false },
          shuffle: { type: Number, optional: false },
          eliminate: { type: Number, optional: false }
        };
      },
      name: "PropInventory"
    };
  }
  constructor(options, metadata = PropInventory2.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.undo = this.__props__.undo;
    this.hint = this.__props__.hint;
    this.shuffle = this.__props__.shuffle;
    this.eliminate = this.__props__.eliminate;
    delete this.__props__;
  }
}
class ClearRecord2 extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          id: { type: String, optional: false },
          mode: { type: String, optional: false },
          level: { type: Number, optional: false },
          floorNumber: { type: Number, optional: false },
          deedCity: { type: String, optional: false },
          deedCommunity: { type: String, optional: false },
          deedLayout: { type: String, optional: false },
          deedValueText: { type: String, optional: false },
          dateStr: { type: String, optional: false },
          steps: { type: Number, optional: false },
          durationSec: { type: Number, optional: false },
          createdAt: { type: Number, optional: false }
        };
      },
      name: "ClearRecord"
    };
  }
  constructor(options, metadata = ClearRecord2.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.id = this.__props__.id;
    this.mode = this.__props__.mode;
    this.level = this.__props__.level;
    this.floorNumber = this.__props__.floorNumber;
    this.deedCity = this.__props__.deedCity;
    this.deedCommunity = this.__props__.deedCommunity;
    this.deedLayout = this.__props__.deedLayout;
    this.deedValueText = this.__props__.deedValueText;
    this.dateStr = this.__props__.dateStr;
    this.steps = this.__props__.steps;
    this.durationSec = this.__props__.durationSec;
    this.createdAt = this.__props__.createdAt;
    delete this.__props__;
  }
}
class PraiseRecord2 extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          id: { type: String, optional: false },
          content: { type: String, optional: false },
          propKey: { type: String, optional: false },
          propName: { type: String, optional: false },
          levelTitle: { type: String, optional: false },
          createdAt: { type: Number, optional: false }
        };
      },
      name: "PraiseRecord"
    };
  }
  constructor(options, metadata = PraiseRecord2.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.id = this.__props__.id;
    this.content = this.__props__.content;
    this.propKey = this.__props__.propKey;
    this.propName = this.__props__.propName;
    this.levelTitle = this.__props__.levelTitle;
    this.createdAt = this.__props__.createdAt;
    delete this.__props__;
  }
}
class PlayerSummary2 extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          totalClears: { type: Number, optional: false },
          builtFloors: { type: Number, optional: false },
          totalAssetWan: { type: Number, optional: false },
          daily1ClearedToday: { type: Boolean, optional: false },
          daily2ClearedToday: { type: Boolean, optional: false },
          freeMaxLevel: { type: Number, optional: false },
          bestDaily2Sec: { type: Number, optional: false },
          totalPraises: { type: Number, optional: false },
          cloudConnected: { type: Boolean, optional: false },
          victoryMessages: { type: common_vendor.UTS.UTSType.withGenerics(Array, [String]), optional: false }
        };
      },
      name: "PlayerSummary"
    };
  }
  constructor(options, metadata = PlayerSummary2.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.totalClears = this.__props__.totalClears;
    this.builtFloors = this.__props__.builtFloors;
    this.totalAssetWan = this.__props__.totalAssetWan;
    this.daily1ClearedToday = this.__props__.daily1ClearedToday;
    this.daily2ClearedToday = this.__props__.daily2ClearedToday;
    this.freeMaxLevel = this.__props__.freeMaxLevel;
    this.bestDaily2Sec = this.__props__.bestDaily2Sec;
    this.totalPraises = this.__props__.totalPraises;
    this.cloudConnected = this.__props__.cloudConnected;
    this.victoryMessages = this.__props__.victoryMessages;
    delete this.__props__;
  }
}
class SavedGameState2 extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          mode: { type: String, optional: false },
          level: { type: Number, optional: false },
          grid: { type: common_vendor.UTS.UTSType.withGenerics(Array, [common_vendor.UTS.UTSType.withGenerics(Array, [Number])]), optional: false },
          steps: { type: Number, optional: false },
          elapsedSec: { type: Number, optional: false },
          savedAt: { type: Number, optional: false }
        };
      },
      name: "SavedGameState"
    };
  }
  constructor(options, metadata = SavedGameState2.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.mode = this.__props__.mode;
    this.level = this.__props__.level;
    this.grid = this.__props__.grid;
    this.steps = this.__props__.steps;
    this.elapsedSec = this.__props__.elapsedSec;
    this.savedAt = this.__props__.savedAt;
    delete this.__props__;
  }
}
exports.PropInventory = PropInventory$1;
exports.SavedGameState = SavedGameState2;
exports.addEliminatedBricks = addEliminatedBricks;
exports.buildLocalSummary = buildLocalSummary;
exports.clearGameProgress = clearGameProgress;
exports.fetchPlayerSummary = fetchPlayerSummary;
exports.fetchPraiseList = fetchPraiseList;
exports.formatDuration = formatDuration;
exports.formatTimestamp = formatTimestamp;
exports.getLastPraiseText = getLastPraiseText;
exports.getTotalEliminatedBricks = getTotalEliminatedBricks;
exports.loadGameProgress = loadGameProgress;
exports.loadLocalRecords = loadLocalRecords;
exports.loadProps = loadProps;
exports.saveGameProgress = saveGameProgress;
exports.saveProps = saveProps;
exports.submitClearRecord = submitClearRecord;
exports.submitPraiseRecord = submitPraiseRecord;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/cloud-service.js.map
