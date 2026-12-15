// 云对象：zhoubao-game (uniCloud 支付宝云 - 多用户独立数据版)
// 按 userId 严格隔离每位玩家的通关记录、楼层进度、每日打卡与夸夸语录

const db = uniCloud.database()
const dbCmd = db.command

module.exports = {
  _before: function () {
    // 轻量私密游戏服务
  },

  /**
   * 按 userId 获取该玩家专属汇总统计 + 今日打卡状态 + 云端甜蜜通关文案
   * @param {string} todayDateStr 格式 YYYY-MM-DD
   * @param {string} userId 玩家唯一标识
   */
  async getSummary(todayDateStr, userId) {
    const recordsCol = db.collection('zhoubao_records')
    const praisesCol = db.collection('zhoubao_praises')
    const configCol = db.collection('zhoubao_config')

    // 读取云端情话配置（所有玩家共享）
    let victoryMessages = []
    const cfgRes = await configCol.where({ key: 'victory_messages' }).limit(1).get()
    if (cfgRes.data && cfgRes.data.length > 0 && Array.isArray(cfgRes.data[0].messages)) {
      victoryMessages = cfgRes.data[0].messages
    }

    const safeUid = String(userId || '').trim()
    if (!safeUid) {
      return {
        errCode: 0,
        errMsg: 'ok',
        data: {
          totalClears: 0,
          totalPraises: 0,
          daily1ClearedToday: false,
          daily2ClearedToday: false,
          freeMaxLevel: 1,
          bestDaily2Sec: 0,
          victoryMessages
        }
      }
    }

    const totalClearsRes = await recordsCol.where({ userId: safeUid }).count()
    const totalPraisesRes = await praisesCol.where({ userId: safeUid }).count()

    const todayRes = await recordsCol
      .where({
        userId: safeUid,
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

    // 该玩家自由模式最高通关等级
    const freeRes = await recordsCol
      .where({ userId: safeUid, mode: 'free' })
      .orderBy('level', 'desc')
      .limit(1)
      .get()
    let freeMaxLevel = 1
    if (freeRes.data && freeRes.data.length > 0) {
      freeMaxLevel = (freeRes.data[0].level || 1) + 1
    }

    // 该玩家每日第 2 关最佳用时
    const bestD2Res = await recordsCol
      .where({ userId: safeUid, mode: 'daily', level: 2 })
      .orderBy('durationSec', 'asc')
      .limit(1)
      .get()
    let bestDaily2Sec = 0
    if (bestD2Res.data && bestD2Res.data.length > 0) {
      bestDaily2Sec = bestD2Res.data[0].durationSec || 0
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
   * 保存该玩家的通关记录与房产证信息
   */
  async saveClearRecord(payload) {
    const safeUid = String(payload.userId || '').trim()
    const doc = {
      userId: safeUid,
      nickname: String(payload.nickname || '').trim(),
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
   * 保存该玩家的夸夸语录
   */
  async savePraise(payload) {
    const safeUid = String(payload.userId || '').trim()
    const doc = {
      userId: safeUid,
      nickname: String(payload.nickname || '').trim(),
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
   * 仅获取该玩家自己的夸夸纪念册列表（绝不串号）
   */
  async getPraiseList(limit = 50, userId = '') {
    const safeUid = String(userId || '').trim()
    if (!safeUid) {
      return { errCode: 0, errMsg: 'ok', data: [] }
    }
    const safeLimit = Math.min(100, Math.max(1, Number(limit) || 50))
    const res = await db.collection('zhoubao_praises')
      .where({ userId: safeUid })
      .orderBy('createdAt', 'desc')
      .limit(safeLimit)
      .get()
    return {
      errCode: 0,
      errMsg: 'ok',
      data: res.data || []
    }
  },

  // ================= ⚔️ 好友在线 1v1 PK 房间服务 =================
  // 直接复用已初始化且带 key 唯一索引的 zhoubao_config 集合（key = 'pk_room_' + roomCode），
  // 避免支付宝云未手动建新表导致 500 错误！

  /**
   * 创建 PK 房间（生成 6 位房间码 + 双方共享棋盘种子）
   */
  async createPkRoom(payload) {
    try {
      const userId = String(payload.userId || '').trim()
      const nickname = String(payload.nickname || '房主').trim()
      const digits = String(Math.floor(1000 + Math.random() * 9000))
      const roomCode = 'PK' + digits
      const seed = Math.floor(Date.now() % 9000000) + 100000
      const roomKey = 'pk_room_' + roomCode

      const doc = {
        key: roomKey,
        docType: 'pk_room',
        roomCode,
        seed,
        status: 'waiting', // waiting | playing | finished
        totalTiles: 140,
        host: {
          userId,
          nickname,
          progress: 0,
          remaining: 140
        },
        guest: {
          userId: '',
          nickname: '',
          progress: 0,
          remaining: 140
        },
        winnerUserId: '',
        winnerNickname: '',
        loserUserId: '',
        loserNickname: '',
        createdAt: Date.now(),
        startedAt: 0,
        finishedAt: 0
      }

      const col = db.collection('zhoubao_config')
      // 若偶发房间号冲突则覆盖旧记录
      const exist = await col.where({ key: roomKey }).limit(1).get()
      if (exist.data && exist.data.length > 0) {
        const oldId = exist.data[0]._id
        await col.doc(oldId).update(doc)
        doc._id = oldId
      } else {
        const res = await col.add(doc)
        doc._id = res.id
      }
      return { errCode: 0, errMsg: 'ok', data: doc }
    } catch (err) {
      return { errCode: 500, errMsg: '创建房间异常：' + (err.message || String(err)) }
    }
  },

  /**
   * 好友通过分享卡片或房间号加入 PK 房间
   */
  async joinPkRoom(payload) {
    try {
      const roomCode = String(payload.roomCode || '').trim().toUpperCase()
      const userId = String(payload.userId || '').trim()
      const nickname = String(payload.nickname || '挑战者').trim()

      if (!roomCode) {
        return { errCode: 400, errMsg: '请输入房间号' }
      }

      const col = db.collection('zhoubao_config')
      const found = await col.where({ key: 'pk_room_' + roomCode }).limit(1).get()
      if (!found.data || found.data.length === 0) {
        return { errCode: 404, errMsg: '房间不存在或已失效，请核对房间号' }
      }

      const room = found.data[0]
      if (room.host && room.host.userId === userId) {
        const nextHost = Object.assign({}, room.host, { nickname })
        await col.doc(room._id).update({ host: dbCmd.set(nextHost) })
        room.host = nextHost
        return { errCode: 0, errMsg: 'ok', data: room }
      }

      const existingGuestUid = (room.guest && room.guest.userId) ? String(room.guest.userId) : ''
      if (existingGuestUid && existingGuestUid !== userId) {
        return { errCode: 409, errMsg: '该房间已经满员啦' }
      }

      const guestObj = existingGuestUid === userId
        ? Object.assign({}, room.guest, { nickname })
        : { userId, nickname, progress: 0, remaining: room.totalTiles || 140 }

      await col.doc(room._id).update({ guest: dbCmd.set(guestObj) })
      room.guest = guestObj
      return { errCode: 0, errMsg: 'ok', data: room }
    } catch (err) {
      return { errCode: 500, errMsg: '加入房间异常：' + (err.message || String(err)) }
    }
  },

  /**
   * 房主点击开始 PK（双方同时进入同一棋盘竞速）
   */
  async startPkMatch(payload) {
    try {
      const roomCode = String(payload.roomCode || '').trim().toUpperCase()
      const userId = String(payload.userId || '').trim()
      const col = db.collection('zhoubao_config')
      const found = await col.where({ key: 'pk_room_' + roomCode }).limit(1).get()
      if (!found.data || found.data.length === 0) {
        return { errCode: 404, errMsg: '房间不存在' }
      }
      const room = found.data[0]
      if (!room.guest || !room.guest.userId) {
        return { errCode: 400, errMsg: '好友还没进来呢，先转发邀请好友吧！' }
      }
      if (room.host.userId !== userId) {
        return { errCode: 403, errMsg: '只有房主可以点击开始 PK 哦' }
      }

      const startedAt = Date.now()
      await col.doc(room._id).update({
        status: 'playing',
        startedAt,
        hostLastPing: startedAt,
        guestLastPing: startedAt
      })
      room.status = 'playing'
      room.startedAt = startedAt
      room.hostLastPing = startedAt
      room.guestLastPing = startedAt
      return { errCode: 0, errMsg: 'ok', data: room }
    } catch (err) {
      return { errCode: 500, errMsg: '开局异常：' + (err.message || String(err)) }
    }
  },

  /**
   * 查询 PK 房间最新状态（不再做激进心跳误踢，仅在玩家真正退出调用 leavePkRoom 时结束棋局）
   */
  async getPkRoom(payload) {
    try {
      const roomCode = String(payload.roomCode || '').trim().toUpperCase()
      if (!roomCode) {
        return { errCode: 400, errMsg: '缺少房间号' }
      }
      const found = await db.collection('zhoubao_config')
        .where({ key: 'pk_room_' + roomCode })
        .limit(1)
        .get()
      if (!found.data || found.data.length === 0) {
        return { errCode: 404, errMsg: '房间不存在' }
      }
      return { errCode: 0, errMsg: 'ok', data: found.data[0] }
    } catch (err) {
      return { errCode: 500, errMsg: '查询房间异常：' + (err.message || String(err)) }
    }
  },

  /**
   * 实时上报进度并裁定胜负
   */
  async syncPkProgress(payload) {
    try {
      const roomCode = String(payload.roomCode || '').trim().toUpperCase()
      const userId = String(payload.userId || '').trim()
      const remaining = Math.max(0, Number(payload.remaining) || 0)
      const totalTiles = Math.max(1, Number(payload.totalTiles) || 140)
      const progress = Math.max(0, Math.min(100, Math.round(((totalTiles - remaining) / totalTiles) * 100)))

      const col = db.collection('zhoubao_config')
      const found = await col.where({ key: 'pk_room_' + roomCode }).limit(1).get()
      if (!found.data || found.data.length === 0) {
        return { errCode: 404, errMsg: '房间不存在' }
      }
      const room = found.data[0]
      const updateData = {}
      let isHost = false

      if (room.host && room.host.userId === userId) {
        isHost = true
        const nextHost = Object.assign({}, room.host, { progress, remaining })
        updateData.host = dbCmd.set(nextHost)
        room.host = nextHost
      } else if (room.guest && room.guest.userId === userId) {
        const nextGuest = Object.assign({}, room.guest, { progress, remaining })
        updateData.guest = dbCmd.set(nextGuest)
        room.guest = nextGuest
      }

      // 若率先清屏（remaining === 0）且对局仍在进行中，裁定该玩家获胜！
      if (remaining === 0 && room.status === 'playing' && !room.winnerUserId) {
        const winner = isHost ? room.host : room.guest
        const loser = isHost ? room.guest : room.host
        updateData.status = 'finished'
        updateData.winnerUserId = winner ? winner.userId : userId
        updateData.winnerNickname = winner ? winner.nickname : '冠军'
        updateData.loserUserId = loser ? loser.userId : ''
        updateData.loserNickname = loser ? loser.nickname : ''
        updateData.finishedAt = Date.now()
        Object.assign(room, updateData)
      }

      if (Object.keys(updateData).length > 0) {
        await col.doc(room._id).update(updateData)
      }

      return { errCode: 0, errMsg: 'ok', data: room }
    } catch (err) {
      return { errCode: 500, errMsg: '同步进度异常：' + (err.message || String(err)) }
    }
  },

  /**
   * 退出 PK 房间（等待中退出解散/离席；对局中退出则自动结束棋局并通知对手）
   */
  async leavePkRoom(payload) {
    try {
      const roomCode = String(payload.roomCode || '').trim().toUpperCase()
      const userId = String(payload.userId || '').trim()
      if (!roomCode) {
        return { errCode: 0, errMsg: 'ok' }
      }

      const col = db.collection('zhoubao_config')
      const found = await col.where({ key: 'pk_room_' + roomCode }).limit(1).get()
      if (!found.data || found.data.length === 0) {
        return { errCode: 0, errMsg: 'ok' }
      }

      const room = found.data[0]
      if (room.status === 'finished' || room.status === 'aborted' || room.status === 'cancelled') {
        return { errCode: 0, errMsg: 'ok', data: room }
      }

      const isHost = room.host && room.host.userId === userId
      const isGuest = room.guest && room.guest.userId === userId
      const fallbackName = String(payload.nickname || '对方').trim()

      const leaverName = isHost
        ? (room.host.nickname || fallbackName)
        : (isGuest ? (room.guest.nickname || fallbackName) : fallbackName)

      let updateData = {}
      if (room.status === 'waiting') {
        if (isHost) {
          updateData = {
            status: 'cancelled',
            endedByUserId: userId,
            endedByNickname: leaverName,
            endReason: `房主【${leaverName}】已退出并解散了房间`,
            finishedAt: Date.now()
          }
        } else if (isGuest) {
          // 挑战者在等待大厅离开，清空 guest 席位并记录通知
          const emptyGuest = {
            userId: '',
            nickname: '',
            progress: 0,
            remaining: room.totalTiles || 140
          }
          await col.doc(room._id).update({ guest: dbCmd.set(emptyGuest) })
          room.guest = emptyGuest
          return { errCode: 0, errMsg: 'ok', data: room }
        }
      } else if (room.status === 'playing') {
        // 对局中任意一方（房主或好友）退出，都立刻结束棋局并通知另一方！
        updateData = {
          status: 'aborted',
          endedByUserId: userId,
          endedByNickname: leaverName,
          endReason: `玩家【${leaverName}】退出了房间，本局 PK 已自动结束`,
          finishedAt: Date.now()
        }
      }

      if (Object.keys(updateData).length > 0) {
        await col.doc(room._id).update(updateData)
        Object.assign(room, updateData)
      }
      return { errCode: 0, errMsg: 'ok', data: room }
    } catch (err) {
      return { errCode: 500, errMsg: '退出房间异常：' + (err.message || String(err)) }
    }
  }
}
