// 云对象：zhoubao-game (uniCloud 支付宝云)
// 负责存储周宝的通关记录、每日挑战打卡、夸夸语录以及云端可随时更新的通关情话

const db = uniCloud.database()

module.exports = {
  _before: function () {
    // 仅供情侣专属私用，无需复杂鉴权
  },

  /**
   * 获取汇总统计 + 今日打卡状态 + 云端甜蜜通关文案
   * @param {string} todayDateStr 格式 YYYY-MM-DD
   */
  async getSummary(todayDateStr) {
    const recordsCol = db.collection('zhoubao_records')
    const praisesCol = db.collection('zhoubao_praises')
    const configCol = db.collection('zhoubao_config')

    const totalClearsRes = await recordsCol.count()
    const totalPraisesRes = await praisesCol.count()

    const todayRes = await recordsCol
      .where({
        mode: 'daily',
        dateStr: todayDateStr
      })
      .get()

    let daily1ClearedToday = false
    let daily2ClearedToday = false
    const todayRows = todayRes.data || []
    for (let i = 0; i < todayRows.length; i++) {
      if (todayRows[i].level === 1) daily1ClearedToday = true
      if (todayRows[i].level === 2) daily2ClearedToday = true
    }

    // 自由模式最高通关等级
    const freeRes = await recordsCol
      .where({ mode: 'free' })
      .orderBy('level', 'desc')
      .limit(1)
      .get()
    let freeMaxLevel = 1
    if (freeRes.data && freeRes.data.length > 0) {
      freeMaxLevel = (freeRes.data[0].level || 1) + 1
    }

    // 每日第 2 关最佳用时
    const bestD2Res = await recordsCol
      .where({ mode: 'daily', level: 2 })
      .orderBy('durationSec', 'asc')
      .limit(1)
      .get()
    let bestDaily2Sec = 0
    if (bestD2Res.data && bestD2Res.data.length > 0) {
      bestDaily2Sec = bestD2Res.data[0].durationSec || 0
    }

    // 读取云端情话配置（你可以在 uniCloud 控制台随时修改 zhoubao_config 表给周宝制造惊喜）
    let victoryMessages = []
    const cfgRes = await configCol.where({ key: 'victory_messages' }).limit(1).get()
    if (cfgRes.data && cfgRes.data.length > 0 && Array.isArray(cfgRes.data[0].messages)) {
      victoryMessages = cfgRes.data[0].messages
    }

    return {
      errCode: 0,
      errMsg: 'ok',
      data: {
        totalClears: totalClearsRes.total || 0,
        totalPraises: totalPraisesRes.total || 0,
        daily1ClearedToday,
        daily2ClearedToday,
        freeMaxLevel,
        bestDaily2Sec,
        victoryMessages
      }
    }
  },

  /**
   * 保存通关记录
   */
  async saveClearRecord(payload) {
    const doc = {
      mode: payload.mode || 'free',
      level: Number(payload.level) || 1,
      floorNumber: Number(payload.floorNumber) || 1,
      deedCity: payload.deedCity || '',
      deedCommunity: payload.deedCommunity || '',
      deedLayout: payload.deedLayout || '',
      deedValueWan: Number(payload.deedValueWan) || 0,
      dateStr: payload.dateStr || '',
      steps: Number(payload.steps) || 0,
      durationSec: Number(payload.durationSec) || 0,
      createdAt: Date.now()
    }
    const res = await db.collection('zhoubao_records').add(doc)
    return {
      errCode: 0,
      errMsg: 'ok',
      id: res.id
    }
  },

  /**
   * 保存周宝的夸夸语录
   */
  async savePraise(payload) {
    const doc = {
      content: String(payload.content || '').trim(),
      propKey: payload.propKey || '',
      propName: payload.propName || '',
      levelTitle: payload.levelTitle || '',
      createdAt: Date.now()
    }
    const res = await db.collection('zhoubao_praises').add(doc)
    return {
      errCode: 0,
      errMsg: 'ok',
      id: res.id
    }
  },

  /**
   * 获取夸夸纪念册列表
   */
  async getPraiseList(limit = 50) {
    const safeLimit = Math.min(100, Math.max(1, Number(limit) || 50))
    const res = await db.collection('zhoubao_praises')
      .orderBy('createdAt', 'desc')
      .limit(safeLimit)
      .get()
    return {
      errCode: 0,
      errMsg: 'ok',
      data: res.data || []
    }
  }
}
