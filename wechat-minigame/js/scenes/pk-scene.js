/**
 * 好友在线 1v1 PK 大厅场景（1:1 像素级复刻小程序 UI）
 */
const { BRICK_THEMES, getSavedThemeId, applyPresetThemeToSlots } = require('../collection.js')
const storage = require('../storage.js')
const sound = require('../sound.js')
const pkClient = require('../pk-client.js')
const {
  roundRectPath,
  drawCartoonBox,
  drawTextCenter,
  measureWrappedTextHeight,
  drawWrappedText,
  HitRegionManager,
  openNativeKeyboard
} = require('../ui/draw-utils.js')

class PkScene {
  constructor(app) {
    this.app = app
    this.hits = new HitRegionManager()
    this.roomCode = ''
    this.joinInput = ''
    this.roomData = null
    this.isHost = false
    this.pollAcc = 0
    this.themeId = getSavedThemeId()
    this.scrollY = 0
    this.maxScroll = 0
    this.touchStartY = 0
    this.scrollStart = 0
    this.isScrolling = false
    this.moved = false
  }

  onEnter(params) {
    this.userId = storage.getOrCreateUserId()
    this.displayNick = storage.getDisplayNickname()
    this.themeId = getSavedThemeId()
    this.roomCode = ''
    this.roomData = null
    this.isHost = false
    this.pollAcc = 0
    this.scrollY = 0
    if (params && params.roomCode) {
      this.joinInput = String(params.roomCode).toUpperCase()
      this.doJoinRoom(this.joinInput)
    }
  }

  onLeave() {
    if (this.roomCode && this.roomData && this.roomData.status === 'waiting') {
      pkClient.leavePkRoom({ roomCode: this.roomCode, userId: this.userId }).catch(() => {})
    }
  }

  doCreateRoom() {
    if (!pkClient.isPkConfigured()) {
      wx.showModal({
        title: 'PK 云接口尚未配置',
        content: '请在 uniCloud 控制台为 zhoubao-game 开启「云对象 URL 化」，并把生成的 HTTPS 地址填入 wechat-minigame/js/config.js 的 PK_API_BASE 即可畅玩在线 PK！',
        showCancel: false
      })
      return
    }
    wx.showLoading({ title: '创建房间中...' })
    pkClient.createPkRoom({ userId: this.userId, nickname: this.displayNick }).then(res => {
      wx.hideLoading()
      if (res && res.errCode === 0 && res.data) {
        this.roomCode = res.data.roomCode
        this.roomData = res.data
        this.isHost = true
        this.app.currentPkRoomCode = this.roomCode
      } else {
        wx.showToast({ title: (res && res.errMsg) || '创建失败', icon: 'none' })
      }
    }).catch(err => {
      wx.hideLoading()
      wx.showToast({ title: '网络异常：' + (err.message || ''), icon: 'none' })
    })
  }

  doJoinRoom(code) {
    const clean = (code || '').trim().toUpperCase()
    if (!clean) {
      wx.showToast({ title: '请输入房间号', icon: 'none' })
      return
    }
    if (!pkClient.isPkConfigured()) {
      wx.showToast({ title: '请先在 js/config.js 配置 PK_API_BASE', icon: 'none' })
      return
    }
    wx.showLoading({ title: '加入房间中...' })
    pkClient.joinPkRoom({ roomCode: clean, userId: this.userId, nickname: this.displayNick }).then(res => {
      wx.hideLoading()
      if (res && res.errCode === 0 && res.data) {
        this.roomCode = clean
        this.roomData = res.data
        this.isHost = res.data.host && res.data.host.userId === this.userId
        this.app.currentPkRoomCode = clean
      } else {
        wx.showToast({ title: (res && res.errMsg) || '加入失败', icon: 'none' })
      }
    }).catch(err => {
      wx.hideLoading()
      wx.showToast({ title: '加入失败：' + (err.message || ''), icon: 'none' })
    })
  }

  doStartMatch() {
    if (!this.roomCode) return
    pkClient.startPkMatch({ roomCode: this.roomCode, userId: this.userId }).then(res => {
      if (res && res.errCode === 0 && res.data) {
        this.launchGame(res.data)
      } else {
        wx.showToast({ title: (res && res.errMsg) || '开战失败', icon: 'none' })
      }
    }).catch(() => {
      wx.showToast({ title: '开战失败，请检查网络', icon: 'none' })
    })
  }

  launchGame(data) {
    const oppName = (data.host && data.host.userId === this.userId)
      ? (data.guest && data.guest.nickname) || '好友'
      : (data.host && data.host.nickname) || '房主'
    const rc = this.roomCode
    this.roomCode = ''
    this.roomData = null
    this.app.goScene('game', {
      mode: 'pk',
      level: 1,
      roomCode: rc,
      seed: Number(data.seed || 1314),
      oppName
    })
  }

  update(dt) {
    if (this.roomCode && this.roomData) {
      this.pollAcc += dt
      if (this.pollAcc >= 1.2) {
        this.pollAcc = 0
        pkClient.getPkRoom({ roomCode: this.roomCode, userId: this.userId }).then(res => {
          if (res && res.errCode === 0 && res.data) {
            this.roomData = res.data
            if (res.data.status === 'playing') {
              this.launchGame(res.data)
            } else if (res.data.status === 'cancelled' || res.data.status === 'aborted') {
              wx.showToast({ title: res.data.endReason || '房间已关闭', icon: 'none' })
              this.roomCode = ''
              this.roomData = null
            }
          }
        }).catch(() => {})
      }
    }
  }

  drawBackChevron(ctx, cx, cy) {
    ctx.save()
    ctx.beginPath()
    ctx.moveTo(cx + 4, cy - 8)
    ctx.lineTo(cx - 4, cy)
    ctx.lineTo(cx + 4, cy + 8)
    ctx.lineWidth = 2.4
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#1A1A1A'
    ctx.stroke()
    ctx.restore()
  }

  render(ctx) {
    const { width: W, height: H, topSafe } = this.app
    this.hits.clear()

    // 绿色底色
    ctx.fillStyle = '#4CD07E'
    ctx.fillRect(0, 0, W, H)

    // 1. 顶部透明导航栏（左 `<` + 居中标题，1:1 复刻截图 4）
    const navY = topSafe + 18
    this.drawBackChevron(ctx, 18, navY)
    drawTextCenter(ctx, '好友在线 PK', W / 2, navY, 15, '#1A1A1A', true)
    this.hits.add('pk_back', 0, topSafe, 54, 40, () => {
      sound.playSfx('tap')
      this.app.goScene('home')
    })

    // 2. 可滚动内容区
    const viewTop = topSafe + 42
    const viewH = H - viewTop
    ctx.save()
    ctx.beginPath()
    ctx.rect(0, viewTop, W, viewH)
    ctx.clip()

    let curY = viewTop + 8 - this.scrollY

    // 2.1 黑底黄框大横幅（1:1 复刻截图 4）
    const bannerH = 78
    ctx.save()
    roundRectPath(ctx, 12, curY, W - 24, bannerH, 16)
    ctx.fillStyle = '#1A1A1A'
    ctx.fill()
    ctx.lineWidth = 3.5
    ctx.strokeStyle = '#FDE047'
    ctx.stroke()
    ctx.restore()
    drawTextCenter(ctx, '⚔️ 好友在线 1v1 极速 PK', W / 2, curY + 28, 18, '#FDE047', true)
    drawTextCenter(ctx, `当前身份：${this.displayNick}`, W / 2, curY + 55, 13, '#FFFFFF', true)
    curY += bannerH + 14

    // 2.2 发起或加入 PK 房间卡片
    const roomCardH = 152
    drawCartoonBox(ctx, 12, curY, W - 24, roomCardH, 16, '#FFFFFF', '#1A1A1A', '#1A1A1A', 4)

    if (!this.roomCode) {
      ctx.save()
      ctx.font = 'bold 14px "PingFang SC", "Microsoft YaHei", sans-serif'
      ctx.fillStyle = '#1A1A1A'
      ctx.textAlign = 'left'
      ctx.textBaseline = 'middle'
      ctx.fillText('🏟️ 发起或加入 PK 房间', 28, curY + 24)
      ctx.restore()

      // 红色大按钮
      const btnY = curY + 42
      drawCartoonBox(ctx, 28, btnY, W - 56, 44, 12, '#EF4444', '#1A1A1A', '#1A1A1A', 3)
      drawTextCenter(ctx, '⚔️ 创建 PK 房间邀请好友', W / 2, btnY + 22, 14, '#FFFFFF', true)
      if (btnY + 44 > viewTop && btnY < H) {
        this.hits.add('pk_create', 28, btnY, W - 56, 46, () => {
          sound.playSfx('tap')
          this.doCreateRoom()
        })
      }

      // 输入框 + 蓝色加入按钮
      const inpY = curY + 100
      const joinW = 68
      const inpW = W - 56 - joinW - 10
      ctx.save()
      roundRectPath(ctx, 28, inpY, inpW, 38, 10)
      ctx.fillStyle = '#FFFFFF'
      ctx.fill()
      ctx.lineWidth = 1.8
      ctx.strokeStyle = '#1A1A1A'
      ctx.stroke()
      ctx.font = `${this.joinInput ? 'bold ' : ''}12px "PingFang SC", "Microsoft YaHei", sans-serif`
      ctx.fillStyle = this.joinInput ? '#1A1A1A' : '#94A3B8'
      ctx.textAlign = 'left'
      ctx.textBaseline = 'middle'
      ctx.fillText(this.joinInput || '输入好友的房间号（如 PK1234）', 38, inpY + 19)
      ctx.restore()
      if (inpY + 38 > viewTop && inpY < H) {
        this.hits.add('pk_inp', 28, inpY, inpW, 38, () => {
          openNativeKeyboard(this.joinInput, 10, 'done', (val) => { this.joinInput = (val || '').trim().toUpperCase() })
        })
      }

      const joinX = 28 + inpW + 10
      drawCartoonBox(ctx, joinX, inpY, joinW, 38, 10, '#3B82F6', '#1A1A1A', '#1A1A1A', 3)
      drawTextCenter(ctx, '加入', joinX + joinW / 2, inpY + 19, 13, '#FFFFFF', true)
      if (inpY + 38 > viewTop && inpY < H) {
        this.hits.add('pk_join', joinX, inpY, joinW, 40, () => {
          sound.playSfx('tap')
          this.doJoinRoom(this.joinInput)
        })
      }
    } else {
      const hostName = (this.roomData && this.roomData.host && this.roomData.host.nickname) || this.displayNick
      const guestName = (this.roomData && this.roomData.guest && this.roomData.guest.nickname) || '等待好友加入...'
      const hasGuest = !!(this.roomData && this.roomData.guest && this.roomData.guest.userId)
      drawTextCenter(ctx, `房间号：${this.roomCode}`, W / 2, curY + 26, 17, '#DC2626', true)
      drawTextCenter(ctx, `${hostName}  VS  ${guestName}`, W / 2, curY + 56, 13, '#1A1A1A', true)

      const half = (W - 68) / 2
      const actY = curY + 86
      drawCartoonBox(ctx, 28, actY, half, 44, 12, '#10B981', '#1A1A1A', '#1A1A1A', 3)
      drawTextCenter(ctx, '💌 微信邀请好友', 28 + half / 2, actY + 22, 13, '#FFFFFF', true)
      if (actY + 44 > viewTop && actY < H) {
        this.hits.add('pk_share', 28, actY, half, 46, () => {
          wx.shareAppMessage({
            title: `⚔️ ${this.displayNick} 邀请你来砖了个砖 1v1 PK！房间号 ${this.roomCode}`,
            query: `pkRoom=${this.roomCode}`
          })
        })
      }

      if (this.isHost && hasGuest) {
        drawCartoonBox(ctx, 40 + half, actY, half, 44, 12, '#EF4444', '#1A1A1A', '#1A1A1A', 3)
        drawTextCenter(ctx, '🚀 立即开战', 40 + half + half / 2, actY + 22, 13, '#FFFFFF', true)
        if (actY + 44 > viewTop && actY < H) {
          this.hits.add('pk_start', 40 + half, actY, half, 46, () => this.doStartMatch())
        }
      } else {
        drawCartoonBox(ctx, 40 + half, actY, half, 44, 12, '#F1F5F9', '#1A1A1A', '#1A1A1A', 3)
        drawTextCenter(ctx, '退出房间', 40 + half + half / 2, actY + 22, 13, '#1A1A1A', true)
        if (actY + 44 > viewTop && actY < H) {
          this.hits.add('pk_leave', 40 + half, actY, half, 46, () => {
            pkClient.leavePkRoom({ roomCode: this.roomCode, userId: this.userId }).catch(() => {})
            this.roomCode = ''
            this.roomData = null
          })
        }
      }
    }
    curY += roomCardH + 14

    // 2.3 赛前选择出战砖块风格（3 列 × 3 行，自适应副标题高度）
    const cols = 3
    const rows = Math.ceil(BRICK_THEMES.length / cols)
    const gap = 9
    const tw = (W - 56 - gap * (cols - 1)) / cols
    const th = 66
    const skinSubText = '双方各自使用自己喜欢的砖块外观，棋盘排布完全一致 100% 公平！'
    const skinSubH = measureWrappedTextHeight(ctx, skinSubText, W - 56, 16, 11, false)
    const gridOffset = 40 + skinSubH + 10
    const skinCardH = gridOffset + rows * (th + gap) + 8
    drawCartoonBox(ctx, 12, curY, W - 24, skinCardH, 16, '#FFFFFF', '#1A1A1A', '#1A1A1A', 4)

    ctx.save()
    ctx.font = 'bold 14px "PingFang SC", "Microsoft YaHei", sans-serif'
    ctx.fillStyle = '#1A1A1A'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText('🎨 赛前选择你的出战砖块风格', 28, curY + 24)
    ctx.restore()
    drawWrappedText(ctx, skinSubText, 28, curY + 40, W - 56, 16, 11, '#64748B', 'left', false)

    const gridTop = curY + gridOffset
    for (let i = 0; i < BRICK_THEMES.length; i++) {
      const thm = BRICK_THEMES[i]
      const tx = 28 + (i % cols) * (tw + gap)
      const ty = gridTop + Math.floor(i / cols) * (th + gap)
      const act = this.themeId === thm.id
      ctx.save()
      roundRectPath(ctx, tx, ty, tw, th, 12)
      ctx.fillStyle = act ? '#FEF08A' : '#FFFFFF'
      ctx.fill()
      ctx.lineWidth = act ? 2.2 : 1.4
      ctx.strokeStyle = act ? '#1A1A1A' : '#CBD5E1'
      ctx.stroke()
      ctx.restore()

      drawTextCenter(ctx, thm.preview, tx + tw / 2, ty + 25, 22, '#1A1A1A', false)
      drawTextCenter(ctx, thm.name, tx + tw / 2, ty + 50, 11.5, '#1A1A1A', true)
      if (ty + th > viewTop && ty < H) {
        this.hits.add(`pk_thm_${thm.id}`, tx, ty, tw, th, () => {
          sound.playSfx('prop')
          applyPresetThemeToSlots(thm.id)
          this.themeId = thm.id
          wx.showToast({ title: `出战皮肤：${thm.name}`, icon: 'none' })
        })
      }
    }
    curY += skinCardH + 14

    // 2.4 好友 PK 规则说明淡黄卡片（动态自适应高度，永不溢出底部边框）
    const ruleText = '1. 同盘竞速：双方同时挑战完全相同的 10×14 棋盘，顶部实时显示双方完成进度，先清屏者获胜！\n2. 公平道具：PK 模式所有道具免费送 2 次，用完即止，不可夸夸续领。\n3. 败将惩罚：输家昵称强制挂「(对手的手下败将)」持续 2 小时不可删除！'
    const ruleTextH = measureWrappedTextHeight(ctx, ruleText, W - 56, 18, 11.5, false)
    const ruleH = Math.max(132, 42 + ruleTextH + 18)
    drawCartoonBox(ctx, 12, curY, W - 24, ruleH, 16, '#FEF9C3', '#1A1A1A', '#1A1A1A', 4)
    ctx.save()
    ctx.font = 'bold 14px "PingFang SC", "Microsoft YaHei", sans-serif'
    ctx.fillStyle = '#1A1A1A'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText('📜 好友 PK 规则说明', 28, curY + 24)
    ctx.restore()
    drawWrappedText(ctx, ruleText, 28, curY + 42, W - 56, 18, 11.5, '#334155', 'left', false)
    curY += ruleH + 28

    const totalContentH = (curY + this.scrollY) - viewTop
    this.maxScroll = Math.max(0, totalContentH - viewH)
    ctx.restore()
  }

  onTouchStart(x, y) {
    this.touchStartY = y
    this.scrollStart = this.scrollY
    this.isScrolling = true
    this.moved = false
  }

  onTouchMove(x, y) {
    if (!this.isScrolling) return
    const dy = this.touchStartY - y
    if (Math.abs(dy) > 6) this.moved = true
    this.scrollY = Math.max(0, Math.min(this.maxScroll, this.scrollStart + dy))
  }

  onTouchEnd(x, y) {
    if (!this.moved) this.hits.dispatchTap(x, y)
    this.isScrolling = false
  }

  onTouchCancel() {
    this.isScrolling = false
  }
}

module.exports = PkScene
