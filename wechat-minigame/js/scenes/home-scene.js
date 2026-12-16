/**
 * 首页场景（1:1 像素级还原原小程序截图：天空草地背景 + 顶部胶囊栏 + 四侧圆标
 * + 34 省前视 3D 卡通楼盘金字塔 + 点击放大 8 头像业主楼 + 底部操作坞 + 文件夹标签收藏弹窗 + 继续挑战弹窗 + 设置弹窗）
 */
const { formatAssetValue, getPropertyDeedForLevel } = require('../real-estate.js')
const {
  ALL_BRICK_CATALOG,
  BRICK_THEMES,
  WALLPAPER_CATALOG,
  getSavedThemeId,
  loadCollectionState,
  getBrickById,
  getWallpaperById,
  applyPresetThemeToSlots,
  replaceBrickSlot,
  resetBrickSlotsToDefault,
  countWallpaperLitPieces,
  isWallpaperPieceLit,
  lightUpWallpaperPiece,
  selectActiveWallpaper
} = require('../collection.js')
const {
  getUserNickname,
  setUserNickname,
  getDisplayNickname,
  getPartnerName,
  setPartnerName,
  getPenaltyRemainMinutes,
  loadLocalRecords,
  loadGameProgress,
  clearGameProgress,
  getTotalEliminatedBricks,
  resetAllUserData
} = require('../storage.js')
const {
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
} = require('../sound.js')
const { getBrickImage, preloadBricks } = require('../assets.js')
const { roundRectPath, drawCartoonBox, drawPill, drawTextCenter, HitRegionManager, openNativeKeyboard } = require('../ui/draw-utils.js')

function makeBuilding(id, name, city, deedTip, gx, gy, tier) {
  const depth = gx + gy
  let h = 56
  let roof = '#64748B'
  let left = '#94A3B8'
  let right = '#64748B'
  let win = '#E2E8F0'
  let rows = 3
  if (tier === 'peak') {
    h = 92; roof = '#0284C7'; left = '#38BDF8'; right = '#0EA5E9'; win = '#E0F2FE'; rows = 5
  } else if (tier === 'tall') {
    h = 78 - depth * 2; roof = '#38BDF8'; left = '#F8FAFC'; right = '#BAE6FD'; win = '#7DD3FC'; rows = 4
  } else if (tier === 'house') {
    h = 38; roof = '#92400E'; left = '#FFFDF5'; right = '#FEF08A'; win = '#60A5FA'; rows = 1
  }
  return { id, name, city, deedTip, gx, gy, depth, tier, h, roof, left, right, win, rows }
}

const PROVINCE_BUILDINGS = [
  makeBuilding('gd', '广东', '深圳市', '深圳湾壹号 368㎡', 0, 0, 'peak'),
  makeBuilding('js', '江苏', '苏州市', '金鸡湖壹号 205㎡', 0, 1, 'tall'),
  makeBuilding('zj', '浙江', '杭州市', '西湖桃源居 242㎡', 1, 0, 'tall'),
  makeBuilding('bj', '北京', '什刹海', '紫禁四合院 580㎡', 0, 2, 'tall'),
  makeBuilding('sc', '四川', '成都市', '太古里公馆 152㎡', 1, 1, 'tall'),
  makeBuilding('sd', '山东', '威海乳山', '银滩海景房 98㎡', 2, 0, 'tall'),
  makeBuilding('fj', '福建', '厦门市', '鼓浪屿海景 148㎡', 0, 3, 'tall'),
  makeBuilding('ha', '河南', '郑州市', '郑东新区美宅 135㎡', 1, 2, 'tall'),
  makeBuilding('he', '河北', '石家庄', '正定悦府 128㎡', 2, 1, 'tall'),
  makeBuilding('sh', '上海', '陆家嘴', '汤臣一品 434㎡', 3, 0, 'tall'),
  makeBuilding('cq', '重庆', '渝中区', '来福士云端 176㎡', 0, 4, 'mid'),
  makeBuilding('hb', '湖北', '武汉市', '东湖畔美宅 136㎡', 1, 3, 'tall'),
  makeBuilding('hn', '湖南', '长沙市', '橘子洲江岸 132㎡', 2, 2, 'tall'),
  makeBuilding('ln', '辽宁', '阜新市', '幸福里公寓 68㎡', 3, 1, 'tall'),
  makeBuilding('yn', '云南', '个旧市', '翠湖雅筑 86㎡', 4, 0, 'mid'),
  makeBuilding('xj', '新疆', '乌鲁木齐', '天山雅居 110㎡', 0, 5, 'mid'),
  makeBuilding('gz', '贵州', '贵阳市', '观山湖悦府 115㎡', 1, 4, 'mid'),
  makeBuilding('ah', '安徽', '合肥市', '天鹅湖雅苑 124㎡', 2, 3, 'tall'),
  makeBuilding('jx', '江西', '南昌市', '赣江观景府 120㎡', 3, 2, 'mid'),
  makeBuilding('sx', '陕西', '西安市', '曲江池大平层 140㎡', 4, 1, 'mid'),
  makeBuilding('nm', '内蒙古', '呼和浩特', '草原晴岚府 118㎡', 5, 0, 'mid'),
  makeBuilding('mo', '澳门', '氹仔区', '海湾云景豪庭 220㎡', 1, 5, 'house'),
  makeBuilding('tj', '天津', '和平区', '五大道洋房 188㎡', 2, 4, 'mid'),
  makeBuilding('sn', '山西', '太原市', '汾河畔雅筑 122㎡', 3, 3, 'mid'),
  makeBuilding('gx', '广西', '桂林市', '漓江山水居 130㎡', 4, 2, 'mid'),
  makeBuilding('hlj', '黑龙江', '鹤岗市', '阳光暖居 38㎡', 5, 1, 'mid'),
  makeBuilding('qh', '青海', '西宁市', '青海湖晴苑 96㎡', 2, 5, 'house'),
  makeBuilding('hi', '海南', '三亚市', '亚龙湾海岛 1280㎡', 3, 4, 'house'),
  makeBuilding('jl', '吉林', '长春市', '净月潭花园 105㎡', 4, 3, 'mid'),
  makeBuilding('gs', '甘肃', '玉门市', '丝路花苑 52㎡', 5, 2, 'mid'),
  makeBuilding('nx', '宁夏', '银川市', '塞上江南居 102㎡', 3, 5, 'house'),
  makeBuilding('hk', '香港', '太平山顶', '白加道庄园 760㎡', 4, 4, 'house'),
  makeBuilding('tw', '台湾', '台北市', '信义区云景 180㎡', 5, 3, 'house'),
  makeBuilding('xz', '西藏', '拉萨市', '布达拉日光居 95㎡', 4, 5, 'house')
]

class HomeScene {
  constructor(app) {
    this.app = app
    this.hits = new HitRegionManager()
    this.time = 0
    this.focusedId = ''
    this.ownerCardBuilding = null
    this.cameraScale = 1
    this.cameraTx = 0
    this.cameraTy = 0
    this.targetScale = 1
    this.targetTx = 0
    this.targetTy = 0
    this.isPanning = false
    this.isPinching = false
    this.panMoved = false
    this.wasPinching = false
    this.modalConsumedTouch = false
    this.panStartX = 0
    this.panStartY = 0
    this.panOriginTx = 0
    this.panOriginTy = 0
    this.pinchStartDist = 0
    this.pinchStartScale = 1
    this.pinchWorldX = 0
    this.pinchWorldY = 0

    this.activeModal = '' // '' | 'settings' | 'collection' | 'wpDetail' | 'resume'
    this.colTab = 'brick' // 'deed' | 'brick' | 'wallpaper'
    this.brickPage = 0
    this.replacingSlot = -1
    this.showCatalogOnly = false
    this.catalogPage = 0
    this.inspectWpId = ''
    this.pendingMode = 'daily'

    this.refreshData()
  }

  refreshData() {
    this.records = loadLocalRecords()
    this.collection = loadCollectionState()
    this.themeId = getSavedThemeId()
    this.wallpaper = getWallpaperById(this.collection.activeWallpaperId)
    this.savedProgress = loadGameProgress()
    this.totalBricks = getTotalEliminatedBricks()
    this.displayNick = getDisplayNickname()
    this.rawNick = getUserNickname()
    this.partnerName = getPartnerName()
    this.penaltyMin = getPenaltyRemainMinutes()
    this.floors = this.records.length
    this.totalAssetWan = this.records.reduce((s, r) => s + (r.deed ? r.deed.valueWan : 0), 0)
    preloadBricks(ALL_BRICK_CATALOG.slice(0, 36))
    preloadBricks(this.collection.activeSlots.map(id => getBrickById(id)))
  }

  onEnter() {
    this.refreshData()
    this.activeModal = ''
    this.resetCamera()
  }

  resetCamera() {
    this.focusedId = ''
    this.ownerCardBuilding = null
    this.targetScale = 1
    this.targetTx = 0
    this.targetTy = 0
  }

  focusBuilding(b, bx, by) {
    const { width, height } = this.app
    this.focusedId = b.id
    this.ownerCardBuilding = null
    this.targetScale = 1.55
    this.targetTx = width * 0.5 - bx * 1.55
    this.targetTy = height * 0.44 - by * 1.55
    playSfx('tap')
  }

  update(dt) {
    this.time += dt
    const k = Math.min(1, dt * 8)
    this.cameraScale += (this.targetScale - this.cameraScale) * k
    this.cameraTx += (this.targetTx - this.cameraTx) * k
    this.cameraTy += (this.targetTy - this.cameraTy) * k
  }

  render(ctx) {
    const { width: W, height: H, topSafe } = this.app
    this.hits.clear()

    // 1. 1:1 天空 + 淡紫地平线 + 鲜绿草坪背景
    const skyH = topSafe + 106
    const bandH = 68
    ctx.fillStyle = '#38BDF8'
    ctx.fillRect(0, 0, W, skyH)
    ctx.fillStyle = '#C7D2FE'
    ctx.fillRect(0, skyH, W, bandH)
    ctx.fillStyle = '#4CD07E'
    ctx.fillRect(0, skyH + bandH, W, H - skyH - bandH)

    // 天空太阳、白云、彩虹与飞行物（位置 1:1 对齐小程序版，彩虹完整露在壁纸馆上方）
    drawTextCenter(ctx, '☀️', W - 104, topSafe + 60, 22, '#FACC15', false)
    drawTextCenter(ctx, '☁️', W - 62, topSafe + 62, 26, '#FFFFFF', false)
    drawTextCenter(ctx, '🌈', W - 36, topSafe + 96, 34, '#FFFFFF', false)
    const t = this.time
    const px = ((t * 28) % (W + 70)) - 35
    drawTextCenter(ctx, '✈️', px, topSafe + 54 + Math.sin(t * 2) * 4, 18, '#FFFFFF', false)
    const kx = ((t * 16 + 150) % (W + 70)) - 35
    drawTextCenter(ctx, '🪁', kx, topSafe + 114 + Math.sin(t * 2.4) * 5, 16, '#FFFFFF', false)
    const bx = W - (((t * 22 + 90) % (W + 70)) - 35)
    drawTextCenter(ctx, '🐦', bx, topSafe + 132 + Math.cos(t * 3) * 4, 14, '#FFFFFF', false)

    // 2. 34 省前视 3D 卡通楼盘金字塔（带连续水波纹 + 点击放大 8 头像业主楼）
    this.renderCityBuildings(ctx, W, H, topSafe)

    // 3. 顶部 HUD 胶囊栏（1:1 复刻截图 2，设置按钮为标准 32×32 对称黑圆角方块）
    const y1 = topSafe + 6
    roundRectPath(ctx, 10, y1, 32, 32, 10)
    ctx.fillStyle = '#1A1A1A'
    ctx.fill()
    drawTextCenter(ctx, '⚙️', 26, y1 + 16, 17, '#FFFFFF', false)
    this.hits.add('btn_settings', 8, y1 - 2, 36, 36, () => {
      playSfx('tap')
      this.activeModal = 'settings'
    })

    drawPill(ctx, 50, y1 + 2, 62, 28, '#1A1A1A')
    drawTextCenter(ctx, '⚡ ∞/∞', 81, y1 + 16, 11, '#FFFFFF', true)

    drawPill(ctx, 118, y1 + 2, 56, 28, '#1A1A1A')
    drawTextCenter(ctx, `🧱 ${this.totalBricks}`, 146, y1 + 16, 11, '#FFFFFF', true)

    drawPill(ctx, 180, y1 + 2, 58, 28, '#FDE047', '#1A1A1A', 2)
    drawTextCenter(ctx, `🏛️ ${this.floors}本`, 209, y1 + 16, 11, '#1A1A1A', true)
    this.hits.add('top_deeds', 180, y1, 58, 32, () => {
      playSfx('tap')
      this.app.goScene('records')
    })

    // 第二行左侧：专属城金色胶囊
    const cityLabel = `🎈 ${this.rawNick}专属城`
    const cityW = Math.max(108, cityLabel.length * 12 + 18)
    drawPill(ctx, 12, y1 + 40, cityW, 26, '#FDE047', '#1A1A1A', 2)
    drawTextCenter(ctx, cityLabel, 12 + cityW / 2, y1 + 53, 11, '#1A1A1A', true)

    // 4. 左右四颗圆形快捷入口（紧贴淡紫地平线下沿，完全不遮挡右上方彩虹）
    const sideY1 = topSafe + 130
    const sideY2 = topSafe + 196
    this.drawSideCircleBtn(ctx, 28, sideY1, '#FEF08A', '🎨', '砖块馆', () => {
      playSfx('tap')
      this.activeModal = 'collection'
      this.colTab = 'brick'
      this.replacingSlot = -1
      this.showCatalogOnly = false
    })
    this.drawSideCircleBtn(ctx, 28, sideY2, '#FDA4AF', '⚔️', '好友PK', () => {
      playSfx('tap')
      this.app.goScene('pk')
    })
    this.drawSideCircleBtn(ctx, W - 28, sideY1, '#BAE6FD', '🖼️', '壁纸馆', () => {
      playSfx('tap')
      this.activeModal = 'collection'
      this.colTab = 'wallpaper'
    })
    this.drawSideCircleBtn(ctx, W - 28, sideY2, '#FBCFE8', '💌', '夸夸墙', () => {
      playSfx('tap')
      this.app.goScene('records', { tab: 'praise' })
    })

    // 5. 底部官方同款操作坞（1:1 复刻截图 1）
    this.renderBottomDock(ctx, W, H)

    // 5.5 点击放大楼盘 8 头像小窗户弹出的「业主」名片卡（1:1 复刻）
    if (this.ownerCardBuilding && !this.activeModal) {
      this.renderOwnerCard(ctx, W, H, topSafe)
    }

    // 6. 弹窗层（打开任意弹窗时清空底层全部点击热区，彻底杜绝点击穿透）
    if (this.activeModal) {
      this.hits.clear()
      if (this.activeModal === 'settings') this.renderSettingsModal(ctx, W, H)
      else if (this.activeModal === 'collection') this.renderCollectionModal(ctx, W, H)
      else if (this.activeModal === 'wpDetail') this.renderWpDetailModal(ctx, W, H)
      else if (this.activeModal === 'resume') this.renderResumeModal(ctx, W, H)
    }
  }

  drawSideCircleBtn(ctx, cx, cy, bg, icon, label, onTap) {
    ctx.beginPath()
    ctx.arc(cx, cy, 21, 0, Math.PI * 2)
    ctx.fillStyle = bg
    ctx.fill()
    ctx.lineWidth = 2
    ctx.strokeStyle = '#1A1A1A'
    ctx.stroke()
    drawTextCenter(ctx, icon, cx, cy - 2, 19, '#1A1A1A', false)
    drawPill(ctx, cx - 22, cy + 15, 44, 16, '#1A1A1A')
    drawTextCenter(ctx, label, cx, cy + 23, 9, '#FFFFFF', true)
    this.hits.add(`side_${label}`, cx - 24, cy - 22, 48, 54, onTap)
  }

  renderCityBuildings(ctx, W, H, topSafe) {
    ctx.save()
    ctx.translate(this.cameraTx, this.cameraTy)
    ctx.scale(this.cameraScale, this.cameraScale)

    const scaleX = Math.min(1, (W - 10) / 360)
    const originX = W / 2
    const originY = topSafe + 206
    const stepX = 30 * scaleX
    const stepY = 22 * scaleX
    const bW = Math.round(46 * scaleX)

    // 底部双侧斜路 + 喷泉广场 + 小树/花朵/小车/摩天轮/小羊
    const plazaY = originY + 9 * stepY + 18
    ctx.save()
    ctx.strokeStyle = '#475569'
    ctx.lineWidth = 14
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(originX - 145 * scaleX, plazaY + 4)
    ctx.lineTo(originX - 28, plazaY - 58)
    ctx.moveTo(originX + 145 * scaleX, plazaY + 4)
    ctx.lineTo(originX + 28, plazaY - 58)
    ctx.stroke()
    ctx.strokeStyle = '#64748B'
    ctx.lineWidth = 10
    ctx.stroke()
    ctx.restore()

    // 喷泉广场底座
    drawCartoonBox(ctx, originX - 18, plazaY - 20, 36, 48, 10, '#94A3B8', '#334155', '#475569', 2)
    drawTextCenter(ctx, '⛲', originX, plazaY + 4, 22, '#FFFFFF', false)
    // 周边公园装饰
    drawTextCenter(ctx, '🌳', originX - 138 * scaleX, plazaY - 20, 20, '#1A1A1A', false)
    drawTextCenter(ctx, '🏡', originX - 142 * scaleX, plazaY + 12, 18, '#1A1A1A', false)
    drawTextCenter(ctx, '🚗', originX - 88 * scaleX, plazaY - 28, 14, '#1A1A1A', false)
    drawTextCenter(ctx, '🌷 🌸', originX - 82 * scaleX, plazaY + 16, 13, '#1A1A1A', false)
    drawTextCenter(ctx, '🎡', originX + 136 * scaleX, plazaY - 22, 22, '#1A1A1A', false)
    drawTextCenter(ctx, '🐑', originX + 134 * scaleX, plazaY + 14, 18, '#1A1A1A', false)
    drawTextCenter(ctx, '🌸 🌿', originX + 74 * scaleX, plazaY + 16, 13, '#1A1A1A', false)

    // 按 depth 从后往前绘制 34 栋楼，聚焦楼放到最顶层绘制
    let focusedItem = null
    for (let i = 0; i < PROVINCE_BUILDINGS.length; i++) {
      const b = PROVINCE_BUILDINGS[i]
      const cx = originX + (b.gx - b.gy) * stepX
      const wave = Math.sin(this.time * 3.0 - b.depth * 0.55) * 4.5
      const baseY = originY + b.depth * stepY + wave
      if (this.focusedId === b.id) {
        focusedItem = { b, cx, baseY }
        continue
      }
      this.drawFrontBuilding(ctx, b, cx, baseY, bW, false)
      if (!this.activeModal) {
        const sx = cx * this.cameraScale + this.cameraTx
        const sy = (baseY - b.h / 2) * this.cameraScale + this.cameraTy
        this.hits.add(`bld_${b.id}`, sx - bW * 0.5, sy - b.h * 0.45, bW, b.h * 0.9, () => {
          this.focusBuilding(b, cx, baseY - b.h * 0.4)
        })
      }
    }

    // 聚焦的省份楼（1:1 复刻截图 7：大蓝标题卡 + 2×4 共 8 头像居民楼）
    if (focusedItem) {
      this.drawFrontBuilding(ctx, focusedItem.b, focusedItem.cx, focusedItem.baseY, bW, true)
    }
    ctx.restore()
  }

  drawFrontBuilding(ctx, b, cx, baseY, bw, isFocused) {
    if (isFocused) {
      const fw = 62
      const fh = 86
      const fx = cx - fw / 2
      const fy = baseY - fh + 10
      // 顶部大蓝标题卡（👑 吉林 / 148 砖）
      drawCartoonBox(ctx, cx - 44, fy - 46, 88, 38, 8, '#2563EB', '#1A1A1A', '#1E3A8A', 3)
      drawTextCenter(ctx, `👑 ${b.name}`, cx, fy - 34, 11, '#FFFFFF', true)
      drawTextCenter(ctx, `${this.totalBricks} 砖`, cx, fy - 18, 11, '#FDE047', true)

      // 8 头像居民楼立面
      drawCartoonBox(ctx, fx, fy, fw, fh, 6, '#CBD5E1', '#1A1A1A', '#475569', 3)
      roundRectPath(ctx, fx + 2, fy + 2, fw - 4, 8, 3)
      ctx.fillStyle = '#64748B'
      ctx.fill()
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 2; c++) {
          const ax = fx + 18 + c * 26
          const ay = fy + 22 + r * 17
          ctx.beginPath()
          ctx.arc(ax, ay, 7.5, 0, Math.PI * 2)
          ctx.fillStyle = (r === 0 && c === 0) ? '#FCE7F3' : '#E2E8F0'
          ctx.fill()
          ctx.lineWidth = 1.4
          ctx.strokeStyle = (r === 0 && c === 0) ? '#EC4899' : '#475569'
          ctx.stroke()
          drawTextCenter(ctx, (r === 0 && c === 0) ? '👸' : '👤', ax, ay + 0.5, 9, '#475569', false)

          // 点击任意一个小窗户头像弹出「业主」名片卡
          if (!this.activeModal && !this.ownerCardBuilding) {
            const sax = ax * this.cameraScale + this.cameraTx
            const say = ay * this.cameraScale + this.cameraTy
            const hitR = 11 * this.cameraScale
            this.hits.add(`win_${b.id}_${r}_${c}`, sax - hitR, say - hitR, hitR * 2, hitR * 2, () => {
              playSfx('tap')
              triggerHaptic('light')
              this.ownerCardBuilding = b
            })
          }
        }
      }
      return
    }

    const h = b.h
    const x = cx - bw / 2
    const y = baseY - h

    // 主体双色立面（左亮右暗）
    roundRectPath(ctx, x, y, bw, h, 4)
    ctx.fillStyle = b.left
    ctx.fill()
    ctx.fillStyle = b.right
    ctx.fillRect(cx, y + 8, bw / 2 - 1, h - 9)

    // 彩色屋顶条
    roundRectPath(ctx, x, y, bw, 10, 4)
    ctx.fillStyle = b.roof
    ctx.fill()
    ctx.lineWidth = 1.6
    ctx.strokeStyle = '#1A1A1A'
    ctx.stroke()

    // 窗户横条
    ctx.fillStyle = b.win
    if (b.tier === 'house') {
      ctx.fillRect(x + 6, y + 16, 12, 6)
      ctx.fillRect(cx + 4, y + 16, 12, 6)
    } else {
      for (let r = 0; r < b.rows; r++) {
        const wy = y + 15 + r * 10
        if (wy + 5 < baseY - 3) {
          ctx.fillRect(x + 6, wy, bw / 2 - 9, 4.5)
          ctx.fillRect(cx + 3, wy, bw / 2 - 9, 4.5)
        }
      }
    }

    // 外粗黑描边
    roundRectPath(ctx, x, y, bw, h, 4)
    ctx.lineWidth = 1.8
    ctx.strokeStyle = '#1A1A1A'
    ctx.stroke()

    // 屋顶上方黑色圆角省份名胶囊（永不换行）
    const tagW = b.name.length >= 3 ? 40 : 32
    drawPill(ctx, cx - tagW / 2, y - 13, tagW, 16, '#1A1A1A')
    drawTextCenter(ctx, b.name, cx, y - 5, 9.5, '#FFFFFF', true)
  }

  renderBottomDock(ctx, W, H) {
    // 1. 闯关达人白色椭圆牌
    const badgeW = 136
    const badgeY = H - 208
    drawCartoonBox(ctx, W / 2 - badgeW / 2, badgeY, badgeW, 46, 23, '#FFFFFF', '#1A1A1A', '#1A1A1A', 3)
    drawTextCenter(ctx, '🧱 闯关达人', W / 2, badgeY + 15, 13, '#1A1A1A', true)
    drawPill(ctx, W / 2 - 48, badgeY + 26, 96, 16, '#1A1A1A')
    drawTextCenter(ctx, `第${this.floors + 1}关 · ¥${Math.round(this.totalAssetWan)}万`, W / 2, badgeY + 34, 9.5, '#FFFFFF', true)

    // 2. 中排：我在哪（蓝） | 盖楼模式（黑金大胶囊 + 红色最高层数标） | 回到中心（黄）
    const row1Y = H - 148
    const sideW = 62
    const sideH = 54
    const centerW = W - sideW * 2 - 44
    const centerX = (W - centerW) / 2

    drawCartoonBox(ctx, 12, row1Y, sideW, sideH, 14, '#3B82F6', '#1A1A1A', '#1D4ED8', 4)
    drawTextCenter(ctx, '📍', 12 + sideW / 2, row1Y + 20, 17, '#FFFFFF', false)
    drawTextCenter(ctx, '我在哪', 12 + sideW / 2, row1Y + 41, 11, '#FFFFFF', true)
    this.hits.add('dock_where', 12, row1Y, sideW, sideH + 4, () => {
      const idx = Math.min(PROVINCE_BUILDINGS.length - 1, Math.max(0, this.floors))
      const b = PROVINCE_BUILDINGS[idx]
      const scaleX = Math.min(1, (W - 10) / 360)
      const cx = W / 2 + (b.gx - b.gy) * 30 * scaleX
      const cy = this.app.topSafe + 206 + b.depth * 22 * scaleX - b.h * 0.4
      this.focusBuilding(b, cx, cy)
    })

    drawCartoonBox(ctx, centerX, row1Y, centerW, 44, 22, '#1A1A1A', '#1A1A1A', '#0F172A', 3)
    drawTextCenter(ctx, '盖楼模式', W / 2, row1Y + 22, 16, '#FDE047', true)
    this.hits.add('dock_tower', centerX, row1Y, centerW, 48, () => this.onStartMode('free'))

    drawPill(ctx, W / 2 - 34, row1Y + 46, 68, 18, '#EF4444')
    drawTextCenter(ctx, `最高 ${this.floors} 层`, W / 2, row1Y + 55, 10, '#FFFFFF', true)

    drawCartoonBox(ctx, W - sideW - 12, row1Y, sideW, sideH, 14, '#FDE047', '#1A1A1A', '#CA8A04', 4)
    drawTextCenter(ctx, '🎯', W - sideW / 2 - 12, row1Y + 20, 17, '#1A1A1A', false)
    drawTextCenter(ctx, '回到中心', W - sideW / 2 - 12, row1Y + 41, 11, '#1A1A1A', true)
    this.hits.add('dock_center', W - sideW - 12, row1Y, sideW, sideH + 4, () => {
      playSfx('tap')
      this.resetCamera()
    })

    // 3. 底排：房产证（白） | 每日搬砖（超大白按钮带绿底条） | 收藏（白）
    const row2Y = H - 80
    const botH = 58
    drawCartoonBox(ctx, 12, row2Y, sideW, botH, 14, '#FFFFFF', '#1A1A1A', '#1A1A1A', 4)
    drawTextCenter(ctx, '🏛️', 12 + sideW / 2, row2Y + 21, 19, '#1A1A1A', false)
    drawTextCenter(ctx, '房产证', 12 + sideW / 2, row2Y + 44, 11, '#1A1A1A', true)
    this.hits.add('dock_deed', 12, row2Y, sideW, botH + 4, () => {
      playSfx('tap')
      this.app.goScene('records', { tab: 'deed' })
    })

    drawCartoonBox(ctx, centerX, row2Y - 2, centerW, botH + 2, 18, '#FFFFFF', '#1A1A1A', '#1A1A1A', 5)
    roundRectPath(ctx, centerX + 18, row2Y + botH - 12, centerW - 36, 5, 2.5)
    ctx.fillStyle = '#BBF7D0'
    ctx.fill()
    drawTextCenter(ctx, '每日搬砖', W / 2, row2Y + 25, 21, '#1A1A1A', true)
    this.hits.add('dock_daily', centerX, row2Y - 2, centerW, botH + 6, () => this.onStartMode('daily'))

    drawCartoonBox(ctx, W - sideW - 12, row2Y, sideW, botH, 14, '#FFFFFF', '#1A1A1A', '#1A1A1A', 4)
    drawTextCenter(ctx, '⭐', W - sideW / 2 - 12, row2Y + 21, 19, '#F59E0B', false)
    drawTextCenter(ctx, '收藏', W - sideW / 2 - 12, row2Y + 44, 11, '#1A1A1A', true)
    this.hits.add('dock_col', W - sideW - 12, row2Y, sideW, botH + 4, () => {
      playSfx('tap')
      this.activeModal = 'collection'
      this.replacingSlot = -1
      this.showCatalogOnly = false
    })
  }

  onStartMode(mode) {
    playSfx('tap')
    this.savedProgress = loadGameProgress()
    if (this.savedProgress && this.savedProgress.mode === mode) {
      this.pendingMode = mode
      this.activeModal = 'resume'
      return
    }
    const lv = mode === 'daily' ? 1 : (this.floors + 1)
    this.app.goScene('game', { mode, level: lv, resume: false })
  }

  // 1:1 复刻截图 8：继续挑战弹窗
  renderOwnerCard(ctx, W, H, topSafe) {
    const b = this.ownerCardBuilding
    if (!b) return
    const cw = 186
    const ch = 224
    const cx = (W - cw) / 2
    const cy = Math.max(topSafe + 126, Math.min(H - 220 - ch - 12, H * 0.27))

    // 点击卡片外空白区域（底部操作坞以上）自动关闭名片卡
    this.hits.add('owner_backdrop', 0, topSafe + 48, W, H - (topSafe + 48) - 216, () => {
      playSfx('tap')
      this.ownerCardBuilding = null
    })

    // 底部 3D 黑色立体底边
    roundRectPath(ctx, cx, cy + 4, cw, ch, 16)
    ctx.fillStyle = '#1A1A1A'
    ctx.fill()

    // 卡片三段式内部裁切（红顶栏 + 蓝头像区 + 白信息区）
    ctx.save()
    roundRectPath(ctx, cx, cy, cw, ch, 16)
    ctx.clip()

    // 1. 顶部红色「业主」栏
    ctx.fillStyle = '#EF4444'
    ctx.fillRect(cx, cy, cw, 30)
    drawTextCenter(ctx, '业主', cx + cw / 2, cy + 15, 13, '#FFFFFF', true)

    // 2. 中部蓝色头像与昵称区
    ctx.fillStyle = '#3B82F6'
    ctx.fillRect(cx, cy + 30, cw, 96)
    // 白色圆角头像框 + 粉底公主头像
    roundRectPath(ctx, cx + (cw - 52) / 2, cy + 44, 52, 52, 13)
    ctx.fillStyle = '#FFFFFF'
    ctx.fill()
    roundRectPath(ctx, cx + (cw - 44) / 2, cy + 48, 44, 44, 10)
    ctx.fillStyle = '#FCE7F3'
    ctx.fill()
    drawTextCenter(ctx, '👸', cx + cw / 2, cy + 71, 28, '#1A1A1A', false)
    drawTextCenter(ctx, this.displayNick, cx + cw / 2, cy + 111, 14, '#FFFFFF', true)

    // 3. 底部白色省份与搬砖数据区
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(cx, cy + 126, cw, ch - 126)
    drawTextCenter(ctx, `${b.name} · ${b.city}`, cx + cw / 2, cy + 146, 13, '#2563EB', true)
    drawTextCenter(ctx, `${this.displayNick}累计搬砖`, cx + cw / 2, cy + 165, 11, '#64748B', false)
    drawTextCenter(ctx, `${this.totalBricks} 砖`, cx + cw / 2, cy + 188, 18, '#EF4444', true)
    drawTextCenter(ctx, `专属房产：${b.deedTip}`, cx + cw / 2, cy + 210, 10.5, '#64748B', false)
    ctx.restore()

    // 外粗黑描边
    roundRectPath(ctx, cx, cy, cw, ch, 16)
    ctx.lineWidth = 2.4
    ctx.strokeStyle = '#1A1A1A'
    ctx.stroke()

    // 点击卡片本身也支持关闭
    this.hits.add('owner_card', cx, cy, cw, ch, () => {
      playSfx('tap')
      this.ownerCardBuilding = null
    })
  }

  renderResumeModal(ctx, W, H) {
    ctx.fillStyle = 'rgba(15,23,42,0.62)'
    ctx.fillRect(0, 0, W, H)
    const cw = W - 56
    const ch = 310
    const cx = 28
    const cy = (H - ch) / 2
    drawCartoonBox(ctx, cx, cy, cw, ch, 22, '#FFFFFF', '#1A1A1A', '#1A1A1A', 5)

    // 关闭 X
    ctx.beginPath()
    ctx.arc(cx + cw - 24, cy + 24, 14, 0, Math.PI * 2)
    ctx.fillStyle = '#1A1A1A'
    ctx.fill()
    drawTextCenter(ctx, '✕', cx + cw - 24, cy + 24, 13, '#FFFFFF', true)
    this.hits.add('res_x', cx + cw - 42, cy + 6, 36, 36, () => { this.activeModal = '' })

    drawPill(ctx, W / 2 - 58, cy + 22, 116, 32, '#1A1A1A')
    drawTextCenter(ctx, '继续挑战', W / 2, cy + 38, 14, '#FDE047', true)

    // 黑色大圆软盘图标
    ctx.beginPath()
    ctx.arc(W / 2, cy + 96, 34, 0, Math.PI * 2)
    ctx.fillStyle = '#1A1A1A'
    ctx.fill()
    drawTextCenter(ctx, '💾', W / 2, cy + 97, 34, '#FFFFFF', false)

    drawTextCenter(ctx, '您有正在进行的无限挑战存档，继续挑战', W / 2, cy + 150, 12.5, '#334155', false)
    drawTextCenter(ctx, '吗？', W / 2, cy + 170, 12.5, '#334155', false)

    drawCartoonBox(ctx, cx + 28, cy + 194, cw - 56, 44, 12, '#EF4444', '#1A1A1A', '#B91C1C', 4)
    drawTextCenter(ctx, '继续游戏', W / 2, cy + 216, 15, '#FFFFFF', true)
    this.hits.add('res_cont', cx + 28, cy + 194, cw - 56, 48, () => {
      playSfx('tap')
      this.activeModal = ''
      this.app.goScene('game', { mode: this.pendingMode, level: this.savedProgress.level, resume: true })
    })

    drawCartoonBox(ctx, cx + 28, cy + 250, cw - 56, 42, 12, '#FFFFFF', '#1A1A1A', '#1A1A1A', 3)
    drawTextCenter(ctx, '重新开始', W / 2, cy + 271, 14, '#1A1A1A', true)
    this.hits.add('res_new', cx + 28, cy + 250, cw - 56, 46, () => {
      playSfx('tap')
      clearGameProgress()
      this.activeModal = ''
      const lv = this.pendingMode === 'daily' ? 1 : (this.floors + 1)
      this.app.goScene('game', { mode: this.pendingMode, level: lv, resume: false })
    })
  }

  // 1:1 复刻截图 2 & 3：顶部凸出三标签收藏弹窗
  renderCollectionModal(ctx, W, H) {
    ctx.fillStyle = 'rgba(15,23,42,0.62)'
    ctx.fillRect(0, 0, W, H)
    const cw = W - 40
    const ch = 468
    const cx = 20
    const cy = (H - ch) / 2 + 16

    // 顶部 3 个凸出文件夹标签（房产 / 砖块 / 壁纸）
    const tabs = [
      { id: 'deed', label: '房产' },
      { id: 'brick', label: '砖块' },
      { id: 'wallpaper', label: '壁纸' }
    ]
    const tabW = (cw - 36) / 3
    for (let i = 0; i < 3; i++) {
      const tx = cx + 10 + i * (tabW + 8)
      const act = this.colTab === tabs[i].id
      roundRectPath(ctx, tx, cy - 36, tabW, 44, 12)
      ctx.fillStyle = act ? '#FFFFFF' : '#E2E8F0'
      ctx.fill()
      ctx.lineWidth = 2.2
      ctx.strokeStyle = '#1A1A1A'
      ctx.stroke()
      drawTextCenter(ctx, tabs[i].label, tx + tabW / 2, cy - 16, 14, '#1A1A1A', true)
      this.hits.add(`ctab_${tabs[i].id}`, tx, cy - 38, tabW, 40, () => {
        playSfx('tap')
        this.colTab = tabs[i].id
        this.replacingSlot = -1
        this.showCatalogOnly = false
      })
    }

    // 主白色圆角大卡片
    drawCartoonBox(ctx, cx, cy, cw, ch, 20, '#FFFFFF', '#1A1A1A', '#1A1A1A', 5)
    // 抹平当前激活标签底线，实现真正文件夹无缝融合
    const actIdx = tabs.findIndex(t => t.id === this.colTab)
    const atx = cx + 10 + actIdx * (tabW + 8)
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(atx + 2, cy - 3, tabW - 4, 8)

    // 右上角黑圆 ✕
    ctx.beginPath()
    ctx.arc(cx + cw - 22, cy + 22, 13, 0, Math.PI * 2)
    ctx.fillStyle = '#1A1A1A'
    ctx.fill()
    drawTextCenter(ctx, '✕', cx + cw - 22, cy + 22, 12, '#FFFFFF', true)
    this.hits.add('col_close', cx + cw - 40, cy + 4, 36, 36, () => {
      playSfx('tap')
      this.activeModal = ''
    })

    if (this.colTab === 'deed') {
      drawTextCenter(ctx, `已盖 ${this.floors} 层楼 · 总估值 ${formatAssetValue(this.totalAssetWan)}`, W / 2, cy + 46, 13, '#B45309', true)
      if (this.records.length === 0) {
        drawTextCenter(ctx, '🏛️', W / 2, cy + 165, 42, '#94A3B8', false)
        drawTextCenter(ctx, '还没有房产证哦，快去通关领第一本吧！', W / 2, cy + 215, 13, '#64748B', false)
      } else {
        for (let i = 0; i < Math.min(4, this.records.length); i++) {
          const d = this.records[i].deed || getPropertyDeedForLevel(this.records[i].level)
          const ry = cy + 68 + i * 78
          drawCartoonBox(ctx, cx + 16, ry, cw - 32, 68, 12, '#FEF2F2', '#DC2626', '#991B1B', 3)
          drawTextCenter(ctx, `${d.badgeIcon} 第${d.level}层 · ${d.fullAddress}`, W / 2, ry + 24, 12, '#991B1B', true)
          drawTextCenter(ctx, `${d.layout} (${d.areaSqm}㎡) · 估值 ${d.valueText}`, W / 2, ry + 48, 11, '#7F1D1D', false)
        }
      }
      drawCartoonBox(ctx, cx + 24, cy + ch - 56, cw - 48, 40, 12, '#1A1A1A', '#1A1A1A', '#0F172A', 3)
      drawTextCenter(ctx, '进入完整房产证柜 →', W / 2, cy + ch - 36, 13, '#FDE047', true)
      this.hits.add('col_go_rec', cx + 24, cy + ch - 56, cw - 48, 44, () => {
        playSfx('tap')
        this.activeModal = ''
        this.app.goScene('records', { tab: 'deed' })
      })
    } else if (this.colTab === 'brick') {
      if (this.replacingSlot >= 0 || this.showCatalogOnly) {
        // 1:1 复刻截图 3：砖块图鉴 4×4 柔和卡片网格
        const perPage = 16
        const maxP = Math.ceil(ALL_BRICK_CATALOG.length / perPage) - 1
        ctx.font = 'bold 13px sans-serif'
        ctx.fillStyle = '#1A1A1A'
        ctx.textAlign = 'left'
        ctx.textBaseline = 'middle'
        const hdr = this.replacingSlot >= 0
          ? `为第 ${this.replacingSlot + 1} 格选砖 (${this.catalogPage + 1}/${maxP + 1})`
          : `砖块图鉴 (${ALL_BRICK_CATALOG.length}/${ALL_BRICK_CATALOG.length})`
        ctx.fillText(hdr, cx + 16, cy + 48)

        drawCartoonBox(ctx, cx + cw - 82, cy + 34, 52, 26, 8, '#FEF08A', '#1A1A1A', '#CA8A04', 2)
        drawTextCenter(ctx, '返回', cx + cw - 56, cy + 47, 11, '#1A1A1A', true)
        this.hits.add('cat_back', cx + cw - 84, cy + 32, 56, 30, () => {
          this.replacingSlot = -1
          this.showCatalogOnly = false
        })

        const start = this.catalogPage * perPage
        const slice = ALL_BRICK_CATALOG.slice(start, start + perPage)
        preloadBricks(slice)
        const gCol = 4
        const gap = 8
        const cellW = (cw - 32 - gap * 3) / gCol
        const cellH = 74
        for (let i = 0; i < slice.length; i++) {
          const bk = slice[i]
          const bx = cx + 16 + (i % gCol) * (cellW + gap)
          const by = cy + 70 + Math.floor(i / gCol) * (cellH + gap)
          drawCartoonBox(ctx, bx, by, cellW, cellH, 10, bk.bg, '#1A1A1A', '#1A1A1A', 2)
          const img = getBrickImage(bk.id)
          if (img) ctx.drawImage(img, bx + (cellW - 38) / 2, by + 6, 38, 38)
          else drawTextCenter(ctx, bk.icon, bx + cellW / 2, by + 26, 22, '#1A1A1A', false)
          drawTextCenter(ctx, bk.name.slice(0, 4), bx + cellW / 2, by + 58, 10, '#1A1A1A', true)
          this.hits.add(`pick_${bk.id}`, bx, by, cellW, cellH, () => {
            if (this.replacingSlot >= 0) {
              playSfx('prop')
              this.collection = replaceBrickSlot(this.replacingSlot, bk.id)
              this.replacingSlot = -1
            }
          })
        }

        const py = cy + ch - 44
        drawTextCenter(ctx, '◀', cx + cw / 2 - 58, py + 12, 16, '#1A1A1A', true)
        this.hits.add('cat_prev', cx + cw / 2 - 80, py - 4, 42, 34, () => {
          this.catalogPage = this.catalogPage > 0 ? this.catalogPage - 1 : maxP
        })
        drawPill(ctx, cx + cw / 2 - 34, py, 68, 24, '#F1F5F9')
        drawTextCenter(ctx, `${this.catalogPage + 1} / ${maxP + 1}`, W / 2, py + 12, 12, '#1A1A1A', true)
        drawTextCenter(ctx, '▶', cx + cw / 2 + 58, py + 12, 16, '#1A1A1A', true)
        this.hits.add('cat_next', cx + cw / 2 + 38, py - 4, 42, 34, () => {
          this.catalogPage = this.catalogPage < maxP ? this.catalogPage + 1 : 0
        })
      } else {
        // 1:1 复刻截图 2：当前棋盘 4×3 槽位 + 更换胶囊 + 绿勾复选框 + 分页器 + 黑色收集进度条 + 恢复默认/图鉴
        const start = this.brickPage * 12
        const gCol = 4
        const gap = 14
        const tileW = (cw - 44 - gap * 3) / gCol
        for (let i = 0; i < 12; i++) {
          const slotIdx = start + i
          const bk = getBrickById(this.collection.activeSlots[slotIdx])
          const bx = cx + 22 + (i % gCol) * (tileW + gap)
          const by = cy + 42 + Math.floor(i / gCol) * 86
          drawCartoonBox(ctx, bx, by, tileW, 52, 10, bk.bg, '#1A1A1A', bk.border, 3)
          const img = getBrickImage(bk.id)
          if (img) ctx.drawImage(img, bx + (tileW - 38) / 2, by + 6, 38, 38)
          else drawTextCenter(ctx, bk.icon, bx + tileW / 2, by + 26, 22, '#1A1A1A', false)

          drawPill(ctx, bx + 4, by + 58, tileW - 8, 20, '#FFFFFF', '#1A1A1A', 1.5)
          drawTextCenter(ctx, '更换', bx + tileW / 2, by + 68, 10, '#1A1A1A', true)
          this.hits.add(`slot_${slotIdx}`, bx, by, tileW, 80, () => {
            playSfx('tap')
            this.replacingSlot = slotIdx
            this.catalogPage = 0
          })
        }

        // 绿色勾选框
        const chkY = cy + 308
        drawCartoonBox(ctx, W / 2 - 86, chkY, 16, 16, 4, '#22C55E', '#1A1A1A', '#15803D', 1)
        drawTextCenter(ctx, '✓', W / 2 - 78, chkY + 8, 11, '#FFFFFF', true)
        drawTextCenter(ctx, '在盖楼模式中使用设置的砖块', W / 2 + 12, chkY + 8, 11, '#1A1A1A', true)

        // 分页器 ◀  1 / 2  ▶
        const pgY = cy + 334
        drawTextCenter(ctx, '◀', W / 2 - 54, pgY + 12, 15, '#1A1A1A', true)
        this.hits.add('pg_prev', W / 2 - 74, pgY - 2, 36, 30, () => { this.brickPage = this.brickPage === 0 ? 1 : 0 })
        drawPill(ctx, W / 2 - 32, pgY, 64, 24, '#F1F5F9')
        drawTextCenter(ctx, `${this.brickPage + 1} / 2`, W / 2, pgY + 12, 12, '#1A1A1A', true)
        drawTextCenter(ctx, '▶', W / 2 + 54, pgY + 12, 15, '#1A1A1A', true)
        this.hits.add('pg_next', W / 2 + 38, pgY - 2, 36, 30, () => { this.brickPage = this.brickPage === 0 ? 1 : 0 })

        // 黑色进度条
        drawPill(ctx, cx + 16, cy + 368, cw - 32, 26, '#1A1A1A')
        ctx.font = 'bold 11px sans-serif'
        ctx.fillStyle = '#FFFFFF'
        ctx.textAlign = 'left'
        ctx.fillText(`已收集砖块：${ALL_BRICK_CATALOG.length} / ${ALL_BRICK_CATALOG.length}`, cx + 28, cy + 381)

        // 底部双白按钮：恢复默认 | 图鉴
        const half = (cw - 44) / 2
        drawCartoonBox(ctx, cx + 16, cy + 404, half, 42, 12, '#FFFFFF', '#1A1A1A', '#1A1A1A', 3)
        drawTextCenter(ctx, '恢复默认', cx + 16 + half / 2, cy + 425, 13, '#1A1A1A', true)
        this.hits.add('btn_reset_def', cx + 16, cy + 404, half, 46, () => {
          playSfx('prop')
          this.collection = resetBrickSlotsToDefault()
          this.refreshData()
          wx.showToast({ title: '已恢复默认软萌贴纸', icon: 'none' })
        })

        drawCartoonBox(ctx, cx + 28 + half, cy + 404, half, 42, 12, '#FFFFFF', '#1A1A1A', '#1A1A1A', 3)
        drawTextCenter(ctx, '图鉴', cx + 28 + half + half / 2, cy + 425, 13, '#1A1A1A', true)
        this.hits.add('btn_open_cat', cx + 28 + half, cy + 404, half, 46, () => {
          playSfx('tap')
          this.showCatalogOnly = true
          this.catalogPage = 0
        })
      }
    } else if (this.colTab === 'wallpaper') {
      drawTextCenter(ctx, `🧩 我的壁纸碎片：${this.collection.wallpaperFragments} 个（满9片兑换整套）`, W / 2, cy + 44, 11, '#B45309', true)
      const ww = (cw - 42) / 2
      const wh = 88
      for (let i = 0; i < WALLPAPER_CATALOG.length; i++) {
        const wp = WALLPAPER_CATALOG[i]
        const wx0 = cx + 16 + (i % 2) * (ww + 10)
        const wy0 = cy + 64 + Math.floor(i / 2) * (wh + 10)
        const lit = countWallpaperLitPieces(this.collection, wp.id)
        const unlocked = this.collection.unlockedWallpaperIds.indexOf(wp.id) >= 0
        const act = this.collection.activeWallpaperId === wp.id
        drawCartoonBox(ctx, wx0, wy0, ww, wh, 12, wp.pageBg, act ? '#FF2E63' : '#1A1A1A', '#1A1A1A', 3)
        drawTextCenter(ctx, wp.previewEmoji, wx0 + ww / 2, wy0 + 24, 20, '#FFFFFF', false)
        drawTextCenter(ctx, wp.name, wx0 + ww / 2, wy0 + 50, 11, '#FFFFFF', true)
        drawPill(ctx, wx0 + 18, wy0 + 64, ww - 36, 17, act ? '#FF2E63' : 'rgba(0,0,0,0.45)')
        drawTextCenter(ctx, act ? '✓ 使用中' : (unlocked ? '点击使用' : `碎片 ${lit}/9`), wx0 + ww / 2, wy0 + 72.5, 10, '#FFFFFF', true)
        this.hits.add(`wp_${wp.id}`, wx0, wy0, ww, wh, () => {
          playSfx('tap')
          if (unlocked) {
            this.collection = selectActiveWallpaper(wp.id)
            this.refreshData()
            wx.showToast({ title: `已换上【${wp.name}】`, icon: 'none' })
          } else {
            this.inspectWpId = wp.id
            this.activeModal = 'wpDetail'
          }
        })
      }
    }
  }

  renderWpDetailModal(ctx, W, H) {
    const wp = getWallpaperById(this.inspectWpId)
    ctx.fillStyle = 'rgba(15,23,42,0.72)'
    ctx.fillRect(0, 0, W, H)
    const cw = W - 44
    const ch = 400
    const cx = 22
    const cy = (H - ch) / 2
    drawCartoonBox(ctx, cx, cy, cw, ch, 20, '#FFFFFF', '#1A1A1A', '#1A1A1A', 5)
    drawTextCenter(ctx, `🧩 ${wp.name}`, W / 2, cy + 28, 16, '#1A1A1A', true)
    const lit = countWallpaperLitPieces(this.collection, wp.id)
    drawTextCenter(ctx, `九宫格进度：${lit}/9 · 可用碎片：${this.collection.wallpaperFragments}`, W / 2, cy + 52, 11, '#64748B', false)

    const cell = 72
    const gap = 8
    const gx = W / 2 - (cell * 3 + gap * 2) / 2
    const gy = cy + 72
    for (let i = 0; i < 9; i++) {
      const px = gx + (i % 3) * (cell + gap)
      const py = gy + Math.floor(i / 3) * (cell + gap)
      const isLit = isWallpaperPieceLit(this.collection, wp.id, i)
      drawCartoonBox(ctx, px, py, cell, cell, 10, isLit ? wp.pageBg : '#E2E8F0', '#1A1A1A', isLit ? '#1A1A1A' : '#94A3B8', 2)
      drawTextCenter(ctx, isLit ? wp.pieceIcons[i] : '🔒', px + cell / 2, py + cell / 2, 24, '#1A1A1A', false)
      this.hits.add(`wpp_${i}`, px, py, cell, cell, () => {
        if (isLit) return
        if (this.collection.wallpaperFragments <= 0) {
          wx.showToast({ title: '碎片不足！通关破纪录即可获得', icon: 'none' })
          return
        }
        playSfx('prop')
        this.collection = lightUpWallpaperPiece(wp.id, i)
        this.refreshData()
      })
    }

    drawCartoonBox(ctx, cx + 40, cy + ch - 52, cw - 80, 38, 12, '#F1F5F9', '#1A1A1A', '#94A3B8', 3)
    drawTextCenter(ctx, '返回壁纸图鉴', W / 2, cy + ch - 33, 13, '#1A1A1A', true)
    this.hits.add('wpd_back', cx + 40, cy + ch - 52, cw - 80, 42, () => { this.activeModal = 'collection' })
  }

  renderSettingsModal(ctx, W, H) {
    ctx.fillStyle = 'rgba(15,23,42,0.65)'
    ctx.fillRect(0, 0, W, H)
    const cw = W - 36
    const ch = Math.min(H - 64, 558)
    const cx = 18
    const cy = (H - ch) / 2
    drawCartoonBox(ctx, cx, cy, cw, ch, 20, '#FFFFFF', '#1A1A1A', '#1A1A1A', 5)
    drawPill(ctx, W / 2 - 74, cy + 12, 148, 30, '#1A1A1A')
    drawTextCenter(ctx, '砖块皮肤与设置', W / 2, cy + 27, 13, '#FDE047', true)

    ctx.beginPath()
    ctx.arc(cx + cw - 22, cy + 24, 13, 0, Math.PI * 2)
    ctx.fillStyle = '#1A1A1A'
    ctx.fill()
    drawTextCenter(ctx, '✕', cx + cw - 22, cy + 24, 12, '#FFFFFF', true)
    this.hits.add('set_close', cx + cw - 40, cy + 6, 36, 36, () => { playSfx('tap'); this.activeModal = '' })

    let y = cy + 54
    const half = (cw - 36) / 2
    drawCartoonBox(ctx, cx + 14, y, half, 38, 10, '#F8FAFC', '#1A1A1A', '#CBD5E1', 2)
    drawTextCenter(ctx, `👤 昵称：${this.rawNick}`, cx + 14 + half / 2, y + 19, 12, '#1A1A1A', true)
    this.hits.add('set_nick', cx + 14, y, half, 40, () => {
      openNativeKeyboard(this.rawNick, 12, 'done', (val) => { setUserNickname(val); this.refreshData() })
    })

    drawCartoonBox(ctx, cx + 22 + half, y, half, 38, 10, '#FFF1F2', '#1A1A1A', '#FDA4AF', 2)
    drawTextCenter(ctx, `💘 对象：${this.partnerName}`, cx + 22 + half + half / 2, y + 19, 12, '#BE123C', true)
    this.hits.add('set_partner', cx + 22 + half, y, half, 40, () => {
      openNativeKeyboard(this.partnerName, 12, 'done', (val) => { setPartnerName(val); this.refreshData() })
    })
    y += 48

    if (this.penaltyMin > 0) {
      drawPill(ctx, cx + 14, y, cw - 28, 22, '#FEF2F2', '#EF4444', 1.5)
      drawTextCenter(ctx, `😈 败将惩罚中（剩${this.penaltyMin}分钟自动解除）`, W / 2, y + 11, 10, '#DC2626', true)
      y += 28
    }

    drawTextCenter(ctx, '🎨 选择 3D 砖块皮肤', W / 2, y + 10, 12, '#475569', true)
    y += 24
    const cols = 4
    const gap = 8
    const tw = (cw - 28 - gap * 3) / cols
    const th = 62
    for (let i = 0; i < BRICK_THEMES.length; i++) {
      const thm = BRICK_THEMES[i]
      const tx = cx + 14 + (i % cols) * (tw + gap)
      const ty = y + Math.floor(i / cols) * (th + gap)
      const active = this.themeId === thm.id
      drawCartoonBox(ctx, tx, ty, tw, th, 10, active ? '#FEF08A' : '#F8FAFC', active ? '#1A1A1A' : '#CBD5E1', active ? '#CA8A04' : '#CBD5E1', 2)
      const img = getBrickImage(thm.iconId)
      if (img) ctx.drawImage(img, tx + (tw - 30) / 2, ty + 6, 30, 30)
      else drawTextCenter(ctx, thm.preview, tx + tw / 2, ty + 22, 20, '#1A1A1A', false)
      drawTextCenter(ctx, thm.name, tx + tw / 2, ty + 49, 10, '#1A1A1A', true)
      this.hits.add(`thm_${thm.id}`, tx, ty, tw, th, () => {
        playSfx('prop')
        applyPresetThemeToSlots(thm.id)
        this.refreshData()
        wx.showToast({ title: `已切换【${thm.name}】`, icon: 'none' })
      })
    }
    y += 2 * (th + gap) + 10

    const muted = isSoundMuted()
    const shakeOn = isScreenShakeEnabled()
    const vibOn = isVibrateEnabled()
    const cdOn = isCountdownEnabled()
    const bw2 = (cw - 28 - 8) / 2

    drawCartoonBox(ctx, cx + 14, y, bw2, 36, 10, muted ? '#F1F5F9' : '#DCFCE7', '#1A1A1A', '#94A3B8', 2)
    drawTextCenter(ctx, muted ? '🔇 音效：关闭' : '🔊 音效：开启', cx + 14 + bw2 / 2, y + 18, 11.5, '#1A1A1A', true)
    this.hits.add('set_snd', cx + 14, y, bw2, 38, () => { toggleSoundMute(); playSfx('tap') })

    drawCartoonBox(ctx, cx + 22 + bw2, y, bw2, 36, 10, cdOn ? '#FEF08A' : '#DCFCE7', '#1A1A1A', '#94A3B8', 2)
    drawTextCenter(ctx, cdOn ? '⏳ 倒计时：开启' : '⏳ 倒计时：关闭', cx + 22 + bw2 + bw2 / 2, y + 18, 11.5, '#1A1A1A', true)
    this.hits.add('set_cd', cx + 22 + bw2, y, bw2, 38, () => {
      const on = toggleCountdownEnabled()
      playSfx('tap')
      wx.showToast({ title: on ? '已开启限时倒计时 ⏳' : '已关闭倒计时，轻松不限时 💕', icon: 'none' })
    })
    y += 44

    drawCartoonBox(ctx, cx + 14, y, bw2, 36, 10, shakeOn ? '#DCFCE7' : '#F1F5F9', '#1A1A1A', '#94A3B8', 2)
    drawTextCenter(ctx, shakeOn ? '📺 晃屏：开启' : '📺 晃屏：关闭', cx + 14 + bw2 / 2, y + 18, 11.5, '#1A1A1A', true)
    this.hits.add('set_shk', cx + 14, y, bw2, 38, () => { toggleScreenShake(); playSfx('tap') })

    drawCartoonBox(ctx, cx + 22 + bw2, y, bw2, 36, 10, vibOn ? '#DCFCE7' : '#F1F5F9', '#1A1A1A', '#94A3B8', 2)
    drawTextCenter(ctx, vibOn ? '📳 震动：开启' : '📳 震动：关闭', cx + 22 + bw2 + bw2 / 2, y + 18, 11.5, '#1A1A1A', true)
    this.hits.add('set_vib', cx + 22 + bw2, y, bw2, 38, () => { const on = toggleVibrate(); playSfx('tap'); if (on) triggerHaptic() })
    y += 48

    drawCartoonBox(ctx, cx + 14, y, cw - 28, 36, 10, '#FEF2F2', '#EF4444', '#FCA5A5', 2)
    drawTextCenter(ctx, '🧹 刷新缓存 / 重置为新玩家账号', W / 2, y + 18, 12, '#DC2626', true)
    this.hits.add('set_reset', cx + 14, y, cw - 28, 38, () => {
      wx.showModal({
        title: '重置确认',
        content: '确定清空本地进度并重置为新玩家吗？',
        success: (r) => {
          if (r.confirm) {
            resetAllUserData()
            resetBrickSlotsToDefault()
            this.refreshData()
            wx.showToast({ title: '已重置', icon: 'none' })
          }
        }
      })
    })
  }

  clampCamera(tx, ty, scale) {
    const { width: W, height: H } = this.app
    const s = Math.max(0.65, Math.min(2.4, scale))
    const cx = W * 0.5
    const cy = H * 0.45
    const maxDx = W * 0.55 * s + 110
    const maxDy = H * 0.48 * s + 130
    const baseTx = cx * (1 - s)
    const baseTy = cy * (1 - s)
    return {
      scale: s,
      tx: Math.max(baseTx - maxDx, Math.min(baseTx + maxDx, tx)),
      ty: Math.max(baseTy - maxDy, Math.min(baseTy + maxDy, ty))
    }
  }

  startPinch(touches) {
    const t0 = touches[0]
    const t1 = touches[1]
    const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY)
    const mx = (t0.clientX + t1.clientX) / 2
    const my = (t0.clientY + t1.clientY) / 2
    this.isPinching = true
    this.wasPinching = true
    this.isPanning = false
    this.focusedId = ''
    this.ownerCardBuilding = null
    this.pinchStartDist = Math.max(12, dist)
    this.pinchStartScale = this.cameraScale
    this.pinchWorldX = (mx - this.cameraTx) / this.cameraScale
    this.pinchWorldY = (my - this.cameraTy) / this.cameraScale
  }

  onTouchStart(x, y, touches) {
    if (this.activeModal) {
      this.modalConsumedTouch = true
      this.isPanning = false
      this.isPinching = false
      this.hits.dispatchTap(x, y)
      return
    }
    this.modalConsumedTouch = false
    if (touches && touches.length >= 2) {
      this.startPinch(touches)
      return
    }
    const { height: H, topSafe } = this.app
    this.isPinching = false
    this.wasPinching = false
    this.panMoved = false
    // 顶部 HUD 与底部操作坞区域仅响应点击，不误触地图拖动
    this.isPanning = y >= topSafe + 42 && y <= H - 210
    this.panStartX = x
    this.panStartY = y
    this.panOriginTx = this.cameraTx
    this.panOriginTy = this.cameraTy
  }

  onTouchMove(x, y, touches) {
    if (this.activeModal) return
    if (touches && touches.length >= 2) {
      if (!this.isPinching) {
        this.startPinch(touches)
        return
      }
      const t0 = touches[0]
      const t1 = touches[1]
      const dist = Math.max(12, Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY))
      const mx = (t0.clientX + t1.clientX) / 2
      const my = (t0.clientY + t1.clientY) / 2
      const rawScale = this.pinchStartScale * (dist / this.pinchStartDist)
      const clampedScale = Math.max(0.65, Math.min(2.4, rawScale))
      const rawTx = mx - this.pinchWorldX * clampedScale
      const rawTy = my - this.pinchWorldY * clampedScale
      const res = this.clampCamera(rawTx, rawTy, clampedScale)
      this.cameraScale = this.targetScale = res.scale
      this.cameraTx = this.targetTx = res.tx
      this.cameraTy = this.targetTy = res.ty
      return
    }
    if (!this.isPanning) return
    const dx = x - this.panStartX
    const dy = y - this.panStartY
    if (!this.panMoved && Math.hypot(dx, dy) > 8) {
      this.panMoved = true
      if (this.focusedId || this.ownerCardBuilding) {
        this.focusedId = ''
        this.ownerCardBuilding = null
      }
    }
    if (this.panMoved) {
      const res = this.clampCamera(this.panOriginTx + dx, this.panOriginTy + dy, this.cameraScale)
      this.cameraTx = this.targetTx = res.tx
      this.cameraTy = this.targetTy = res.ty
    }
  }

  onTouchEnd(x, y, touches) {
    if (this.modalConsumedTouch) {
      if (!touches || touches.length === 0) {
        this.modalConsumedTouch = false
      }
      return
    }
    if (this.activeModal) return
    // 双指松开一根手指时无缝切回单指平移，不跳动
    if (touches && touches.length === 1 && this.isPinching) {
      this.isPinching = false
      this.isPanning = true
      this.panMoved = true
      this.panStartX = touches[0].clientX
      this.panStartY = touches[0].clientY
      this.panOriginTx = this.cameraTx
      this.panOriginTy = this.cameraTy
      return
    }
    if (!touches || touches.length === 0) {
      const shouldTap = !this.panMoved && !this.wasPinching
      this.isPanning = false
      this.isPinching = false
      this.panMoved = false
      this.wasPinching = false
      if (shouldTap) {
        this.hits.dispatchTap(x, y)
      }
    }
  }

  onTouchCancel() {
    this.isPanning = false
    this.isPinching = false
    this.panMoved = false
    this.wasPinching = false
    this.modalConsumedTouch = false
  }
}

module.exports = HomeScene
