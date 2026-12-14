"use strict";
const common_vendor = require("../common/vendor.js");
const MUTE_STORAGE_KEY = "zhoubao_sound_muted_v1";
let isMutedCache = false;
let initialized = false;
function ensureInit() {
  if (initialized)
    return null;
  initialized = true;
  try {
    const val = common_vendor.index.getStorageSync(MUTE_STORAGE_KEY, true);
    if (typeof val == "boolean") {
      isMutedCache = val;
    }
  } catch (e) {
    isMutedCache = false;
  }
}
function isSoundMuted() {
  ensureInit();
  return isMutedCache;
}
function toggleSoundMute() {
  ensureInit();
  isMutedCache = !isMutedCache;
  try {
    common_vendor.index.setStorageSync(MUTE_STORAGE_KEY, isMutedCache);
  } catch (e) {
  }
  return isMutedCache;
}
function playSfx(name) {
  ensureInit();
  if (isMutedCache) {
    return null;
  }
  try {
    const ctx = common_vendor.index.createInnerAudioContext();
    ctx.src = `/static/audio/${name}.wav`;
    ctx.volume = 0.85;
    ctx.onEnded(() => {
      ctx.destroy();
    });
    ctx.onError(() => {
      ctx.destroy();
    });
    ctx.play();
  } catch (e) {
  }
}
exports.isSoundMuted = isSoundMuted;
exports.playSfx = playSfx;
exports.toggleSoundMute = toggleSoundMute;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/sound.js.map
