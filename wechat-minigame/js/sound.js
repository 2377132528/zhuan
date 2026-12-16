/**
 * 微信小游戏高性能音效池 + 晃屏/震动开关（默认关闭晃屏与震动）
 */
const MUTE_KEY = 'zhoubao_mg_muted_v1'
const SHAKE_KEY = 'zhoubao_mg_shake_v1'
const VIB_KEY = 'zhoubao_mg_vib_v1'
const COUNTDOWN_KEY = 'zhoubao_mg_countdown_v1'

let muted = false
let shakeEnabled = false
let vibrateEnabled = false
let countdownEnabled = false
let inited = false
const pool = new Map()
const lastPlay = new Map()

function init() {
  if (inited) return
  inited = true
  try {
    const m = wx.getStorageSync(MUTE_KEY)
    if (typeof m === 'boolean') muted = m
    const s = wx.getStorageSync(SHAKE_KEY)
    if (typeof s === 'boolean') shakeEnabled = s
    const v = wx.getStorageSync(VIB_KEY)
    if (typeof v === 'boolean') vibrateEnabled = v
    const c = wx.getStorageSync(COUNTDOWN_KEY)
    if (typeof c === 'boolean') countdownEnabled = c
  } catch (e) {}
}

function isSoundMuted() { init(); return muted }
function toggleSoundMute() {
  init()
  muted = !muted
  try { wx.setStorageSync(MUTE_KEY, muted) } catch (e) {}
  return muted
}

function isScreenShakeEnabled() { init(); return shakeEnabled }
function toggleScreenShake() {
  init()
  shakeEnabled = !shakeEnabled
  try { wx.setStorageSync(SHAKE_KEY, shakeEnabled) } catch (e) {}
  return shakeEnabled
}

function isVibrateEnabled() { init(); return vibrateEnabled }
function toggleVibrate() {
  init()
  vibrateEnabled = !vibrateEnabled
  try { wx.setStorageSync(VIB_KEY, vibrateEnabled) } catch (e) {}
  return vibrateEnabled
}

function isCountdownEnabled() { init(); return countdownEnabled }
function toggleCountdownEnabled() {
  init()
  countdownEnabled = !countdownEnabled
  try { wx.setStorageSync(COUNTDOWN_KEY, countdownEnabled) } catch (e) {}
  return countdownEnabled
}

function triggerHaptic() {
  init()
  if (!vibrateEnabled) return
  try { wx.vibrateShort({ type: 'light' }) } catch (e) {}
}

function playSfx(name) {
  init()
  if (muted) return
  const now = Date.now()
  if (now - (lastPlay.get(name) || 0) < 45) return
  lastPlay.set(name, now)
  try {
    let ctx = pool.get(name)
    if (!ctx) {
      ctx = wx.createInnerAudioContext()
      ctx.src = `static/audio/${name}.wav`
      ctx.volume = 0.85
      pool.set(name, ctx)
    } else {
      ctx.stop()
    }
    ctx.play()
  } catch (e) {}
}

module.exports = {
  isSoundMuted,
  toggleSoundMute,
  isScreenShakeEnabled,
  toggleScreenShake,
  isVibrateEnabled,
  toggleVibrate,
  isCountdownEnabled,
  toggleCountdownEnabled,
  triggerHaptic,
  playSfx
}
