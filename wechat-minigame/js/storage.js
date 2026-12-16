/**
 * 多用户本地身份、房产记录、夸夸语录、道具库存、关卡存档与设置存储
 */
const { getPropertyDeedForLevel } = require('./real-estate.js')

const KEYS = {
  USER_ID: 'zhoubao_mg_uid_v1',
  NICKNAME: 'zhoubao_mg_nick_v1',
  PARTNER: 'zhoubao_mg_partner_v1',
  PENALTY: 'zhoubao_mg_pk_penalty_v1',
  RECORDS: 'zhoubao_mg_records_v1',
  PRAISES: 'zhoubao_mg_praises_v1',
  PROPS: 'zhoubao_mg_props_v1',
  PROGRESS: 'zhoubao_mg_progress_v1',
  TOTAL_BRICKS: 'zhoubao_mg_total_bricks_v1',
  LAST_PRAISE: 'zhoubao_mg_last_praise_v1'
}

function getOrCreateUserId() {
  try {
    const existing = wx.getStorageSync(KEYS.USER_ID)
    if (existing && typeof existing === 'string') return existing
  } catch (e) {}
  const uid = 'u_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8)
  try { wx.setStorageSync(KEYS.USER_ID, uid) } catch (e) {}
  return uid
}

function getUserNickname() {
  try {
    const val = wx.getStorageSync(KEYS.NICKNAME)
    if (val && typeof val === 'string' && val.trim()) return val.trim()
  } catch (e) {}
  return '周宝'
}

function setUserNickname(name) {
  const clean = (name || '').trim().slice(0, 12) || '周宝'
  try { wx.setStorageSync(KEYS.NICKNAME, clean) } catch (e) {}
  return clean
}

function getPartnerName() {
  try {
    const val = wx.getStorageSync(KEYS.PARTNER)
    if (val && typeof val === 'string' && val.trim()) return val.trim()
  } catch (e) {}
  return '对象'
}

function setPartnerName(name) {
  const clean = (name || '').trim().slice(0, 12) || '对象'
  try { wx.setStorageSync(KEYS.PARTNER, clean) } catch (e) {}
  return clean
}

function applyPkLoserPenalty(winnerNickname) {
  const cleanWinner = (winnerNickname || '').trim() || '好友'
  const expireAt = Date.now() + 2 * 60 * 60 * 1000
  try {
    wx.setStorageSync(KEYS.PENALTY, JSON.stringify({ winner: cleanWinner, expireAt }))
  } catch (e) {}
}

function getActivePkPenalty() {
  try {
    const raw = wx.getStorageSync(KEYS.PENALTY)
    if (!raw) return null
    const obj = typeof raw === 'string' ? JSON.parse(raw) : raw
    if (obj && obj.expireAt > Date.now()) return obj
    wx.removeStorageSync(KEYS.PENALTY)
  } catch (e) {}
  return null
}

function getDisplayNickname() {
  const base = getUserNickname()
  const p = getActivePkPenalty()
  if (p) return `${base}(${p.winner}的手下败将)`
  return base
}

function getPenaltyRemainMinutes() {
  const p = getActivePkPenalty()
  if (!p) return 0
  return Math.max(1, Math.ceil((p.expireAt - Date.now()) / 60000))
}

function loadLocalRecords() {
  try {
    const raw = wx.getStorageSync(KEYS.RECORDS)
    if (raw) return typeof raw === 'string' ? JSON.parse(raw) : raw
  } catch (e) {}
  return []
}

function saveClearRecord(mode, level, steps, durationSec) {
  const records = loadLocalRecords()
  const floor = records.length + 1
  const deed = getPropertyDeedForLevel(floor)
  records.unshift({
    mode,
    level: floor,
    steps,
    durationSec,
    clearedAt: Date.now(),
    deed
  })
  try { wx.setStorageSync(KEYS.RECORDS, JSON.stringify(records.slice(0, 200))) } catch (e) {}
  return deed
}

function loadPraiseRecords() {
  try {
    const raw = wx.getStorageSync(KEYS.PRAISES)
    if (raw) return typeof raw === 'string' ? JSON.parse(raw) : raw
  } catch (e) {}
  return []
}

function savePraiseRecord(content, propKey, propName, levelTitle) {
  const list = loadPraiseRecords()
  list.unshift({ content, propKey, propName, levelTitle, createdAt: Date.now() })
  try {
    wx.setStorageSync(KEYS.PRAISES, JSON.stringify(list.slice(0, 200)))
    wx.setStorageSync(KEYS.LAST_PRAISE, content)
  } catch (e) {}
}

function getLastPraiseText() {
  try { return wx.getStorageSync(KEYS.LAST_PRAISE) || '' } catch (e) { return '' }
}

function loadProps() {
  try {
    const raw = wx.getStorageSync(KEYS.PROPS)
    if (raw) {
      const obj = typeof raw === 'string' ? JSON.parse(raw) : raw
      return {
        undo: Number(obj.undo || 0),
        hint: Number(obj.hint || 0),
        shuffle: Number(obj.shuffle || 0),
        eliminate: Number(obj.eliminate || 0)
      }
    }
  } catch (e) {}
  return { undo: 1, hint: 1, shuffle: 1, eliminate: 1 }
}

function saveProps(inv) {
  try { wx.setStorageSync(KEYS.PROPS, JSON.stringify(inv)) } catch (e) {}
}

function loadGameProgress() {
  try {
    const raw = wx.getStorageSync(KEYS.PROGRESS)
    if (!raw) return null
    const obj = typeof raw === 'string' ? JSON.parse(raw) : raw
    if (obj && Array.isArray(obj.grid) && obj.grid.length === 14) return obj
  } catch (e) {}
  return null
}

function saveGameProgress(progress) {
  try {
    wx.setStorage({ key: KEYS.PROGRESS, data: JSON.stringify(progress) })
  } catch (e) {}
}

function clearGameProgress() {
  try { wx.removeStorageSync(KEYS.PROGRESS) } catch (e) {}
}

function getTotalEliminatedBricks() {
  try { return Number(wx.getStorageSync(KEYS.TOTAL_BRICKS) || 0) } catch (e) { return 0 }
}

function addEliminatedBricks(delta) {
  const next = getTotalEliminatedBricks() + delta
  try { wx.setStorage({ key: KEYS.TOTAL_BRICKS, data: next }) } catch (e) {}
  return next
}

function formatDuration(sec) {
  const s = Math.max(0, Math.floor(sec))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
}

function resetAllUserData() {
  Object.values(KEYS).forEach(k => {
    try { wx.removeStorageSync(k) } catch (e) {}
  })
}

module.exports = {
  getOrCreateUserId,
  getUserNickname,
  setUserNickname,
  getPartnerName,
  setPartnerName,
  applyPkLoserPenalty,
  getDisplayNickname,
  getPenaltyRemainMinutes,
  loadLocalRecords,
  saveClearRecord,
  loadPraiseRecords,
  savePraiseRecord,
  getLastPraiseText,
  loadProps,
  saveProps,
  loadGameProgress,
  saveGameProgress,
  clearGameProgress,
  getTotalEliminatedBricks,
  addEliminatedBricks,
  formatDuration,
  resetAllUserData
}
