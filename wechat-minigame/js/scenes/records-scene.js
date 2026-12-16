/**
 * 房产证、夸夸收藏与战绩册场景（1:1 像素级复刻小程序截图 5 & 6）
 */
const { formatAssetValue, getPropertyDeedForLevel } = require('../real-estate.js')
const storage = require('../storage.js')
const sound = require('../sound.js')
const {
  roundRectPath,
  drawCartoonBox,
  drawPill,
  drawTextCenter,
  measureWrappedTextHeight,
  drawWrappedText,
  HitRegionManager
} = require('../ui/draw-utils.js')

function formatDateTime(ts) {
  if (!ts) return ''
  const d = new Date(ts)
  const pad = n => (n < 10 ? '0' + n : '' + n)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

class RecordsScene {
  constructor(app) {
    this.app = app
    this.hits = new HitRegionManager()
    this.tab = 'deed' // 'deed' | 'praise' | 'stats'
    this.scrollY = 0
    this.maxScroll = 0
    this.touchStartY = 0
    this.scrollStart = 0
    this.isScrolling = false
    this.moved = false
  }

  onEnter(params) {
    this.records = storage.loadLocalRecords()
    this.praises = storage.loadPraiseRecords()
    this.totalWan = this.records.reduce((s, r) => s + (r.deed ? r.deed.valueWan : 0), 0)
    this.tab = (params && params.tab) ? params.tab : 'deed'
    this.scrollY = 0
    this.maxScroll = 0
  }

  update() {}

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

    // 1. 顶部导航栏（左 `<` + 居中标题）
    const navY = topSafe + 18
    this.drawBackChevron(ctx, 18, navY)
    drawTextCenter(ctx, `${storage.getUserNickname()}的房产证与夸夸册`, W / 2, navY, 14.5, '#1A1A1A', true)
    this.hits.add('rec_back', 0, topSafe, 54, 40, () => {
      sound.playSfx('tap')
      this.app.goScene('home')
    })

    // 2. 白色三栏数据总览卡片（1:1 复刻截图 5 & 6）
    const cardY = topSafe + 48
    const cardH = 74
    drawCartoonBox(ctx, 12, cardY, W - 24, cardH, 16, '#FFFFFF', '#1A1A1A', '#1A1A1A', 4)

    const colW = (W - 24) / 3
    const cols = [
      { val: `${this.records.length} 层`, lbl: '已盖楼层', color: '#1A1A1A' },
      { val: formatAssetValue(this.totalWan), lbl: '房产总估值', color: '#EF4444' },
      { val: `${this.praises.length}`, lbl: '夸夸语录', color: '#1A1A1A' }
    ]
    for (let i = 0; i < 3; i++) {
      const cx = 12 + colW * i + colW / 2
      drawTextCenter(ctx, cols[i].val, cx, cardY + 27, 17, cols[i].color, true)
      drawTextCenter(ctx, cols[i].lbl, cx, cardY + 52, 11, '#64748B', false)
      if (i > 0) {
        ctx.save()
        ctx.beginPath()
        ctx.moveTo(12 + colW * i, cardY + 20)
        ctx.lineTo(12 + colW * i, cardY + 52)
        ctx.lineWidth = 1.5
        ctx.strokeStyle = '#E2E8F0'
        ctx.stroke()
        ctx.restore()
      }
    }

    // 3. 黑色三段式 Tab 栏（黄底选中胶囊，1:1 复刻截图 5 & 6）
    const tabY = cardY + cardH + 14
    const tabH = 44
    roundRectPath(ctx, 12, tabY, W - 24, tabH, 14)
    ctx.fillStyle = '#1A1A1A'
    ctx.fill()

    const tabs = [
      { id: 'deed', label: '🏛️ 房产证柜' },
      { id: 'praise', label: '💌 夸夸收藏' },
      { id: 'stats', label: '🏆 战绩' }
    ]
    const tw = (W - 32) / 3
    for (let i = 0; i < 3; i++) {
      const t = tabs[i]
      const tx = 16 + i * tw
      const active = this.tab === t.id
      if (active) {
        roundRectPath(ctx, tx, tabY + 4, tw, tabH - 8, 10)
        ctx.fillStyle = '#FDE047'
        ctx.fill()
      }
      drawTextCenter(ctx, t.label, tx + tw / 2, tabY + tabH / 2, 12.5, active ? '#1A1A1A' : '#FFFFFF', true)
      this.hits.add(`rtab_${t.id}`, tx, tabY, tw, tabH, () => {
        sound.playSfx('tap')
        this.tab = t.id
        this.scrollY = 0
      })
    }

    // 4. 列表滚动区
    const listY = tabY + tabH + 14
    const listH = H - listY - 8
    ctx.save()
    ctx.beginPath()
    ctx.rect(0, listY, W, listH)
    ctx.clip()

    let curY = listY - this.scrollY

    if (this.tab === 'deed') {
      // 下一层待解锁黄色预览卡（动态自适应高度，长地址不溢出）
      const nextLv = this.records.length + 1
      const nextD = getPropertyDeedForLevel(nextLv)
      const nextAddr = `${nextD.fullAddress} · ${nextD.areaSqm}㎡ ${nextD.layout}（估值 ${nextD.valueText}）`
      const addrH = measureWrappedTextHeight(ctx, nextAddr, W - 52, 18, 12, true)
      const nextH = Math.max(76, 38 + addrH + 14)
      drawCartoonBox(ctx, 12, curY, W - 24, nextH, 14, '#FEF9C3', '#1A1A1A', '#1A1A1A', 3)
      ctx.save()
      ctx.font = 'bold 12.5px "PingFang SC", "Microsoft YaHei", sans-serif'
      ctx.fillStyle = '#B45309'
      ctx.textAlign = 'left'
      ctx.textBaseline = 'middle'
      ctx.fillText(`🔓 下一层待解锁（第 ${nextLv} 层）`, 26, curY + 22)
      ctx.restore()
      drawWrappedText(ctx, nextAddr, 26, curY + 38, W - 52, 18, 12, '#1A1A1A', 'left', true)
      curY += nextH + 14

      if (this.records.length === 0) {
        // 空状态柔绿白大卡片（1:1 复刻截图 6）
        const empH = 190
        ctx.save()
        roundRectPath(ctx, 12, curY, W - 24, empH, 18)
        ctx.fillStyle = '#E6F7ED'
        ctx.fill()
        ctx.lineWidth = 1.6
        ctx.strokeStyle = '#1A1A1A'
        ctx.stroke()
        ctx.restore()
        drawTextCenter(ctx, '🏛️', W / 2, curY + 68, 42, '#64748B', false)
        drawWrappedText(
          ctx,
          '还没有领到房产证呢，快去通关拿下第一本鹤岗房产证吧！',
          36, curY + 114, W - 72, 20, 13, '#334155', 'center', true
        )
        curY += empH + 16
      } else {
        for (let i = 0; i < this.records.length; i++) {
          const item = this.records[i]
          const d = item.deed || getPropertyDeedForLevel(item.level)
          const h = 88
          if (curY + h >= listY && curY <= H) {
            drawCartoonBox(ctx, 12, curY, W - 24, h, 14, '#DC2626', '#1A1A1A', '#991B1B', 4)
            drawTextCenter(ctx, `${d.badgeIcon} 第 ${d.level} 层 · ${d.fullAddress}`, W / 2, curY + 24, 13, '#FEF08A', true)
            drawTextCenter(ctx, `${d.layout} (${d.areaSqm}㎡) · 估值 ${d.valueText}`, W / 2, curY + 48, 12, '#FFFFFF', true)
            drawTextCenter(ctx, `用时 ${storage.formatDuration(item.durationSec)} · ${item.steps} 步 · ${d.certNo}`, W / 2, curY + 70, 10, '#FECACA', false)
          }
          curY += h + 12
        }
      }
    } else if (this.tab === 'praise') {
      if (this.praises.length === 0) {
        const empH = 170
        ctx.save()
        roundRectPath(ctx, 12, curY, W - 24, empH, 18)
        ctx.fillStyle = '#E6F7ED'
        ctx.fill()
        ctx.lineWidth = 1.6
        ctx.strokeStyle = '#1A1A1A'
        ctx.stroke()
        ctx.restore()
        drawTextCenter(ctx, '💌', W / 2, curY + 62, 38, '#F43F5E', false)
        drawWrappedText(ctx, '还没有夸夸语录哦，在游戏里夸夸对象就能免费领道具并珍藏在这里 💕', 34, curY + 106, W - 68, 19, 12.5, '#334155', 'center', true)
        curY += empH + 16
      } else {
        // 1:1 复刻截图 5 的白底黑框夸夸卡（按语录长度动态撑高，长夸夸不重叠）
        for (let i = 0; i < this.praises.length; i++) {
          const p = this.praises[i]
          const quote = `“${p.content}”`
          const quoteH = measureWrappedTextHeight(ctx, quote, W - 52, 21, 15, true)
          const h = Math.max(102, 46 + quoteH + 30)
          if (curY + h >= listY && curY <= H) {
            drawCartoonBox(ctx, 12, curY, W - 24, h, 16, '#FFFFFF', '#1A1A1A', '#1A1A1A', 4)
            // 左上红粉胶囊：兑换了【xxx】
            const badgeText = `兑换了【${p.propName || '智能提示'}】`
            const bw = Math.min(168, badgeText.length * 11 + 18)
            drawPill(ctx, 26, curY + 14, bw, 22, '#F43F5E')
            drawTextCenter(ctx, badgeText, 26 + bw / 2, curY + 25, 11, '#FFFFFF', true)

            // 右上时间
            ctx.save()
            ctx.font = '11px "PingFang SC", "Microsoft YaHei", sans-serif'
            ctx.fillStyle = '#94A3B8'
            ctx.textAlign = 'right'
            ctx.textBaseline = 'middle'
            ctx.fillText(formatDateTime(p.createdAt), W - 26, curY + 25)
            ctx.restore()

            // 中间加粗语录
            drawWrappedText(ctx, quote, 26, curY + 46, W - 52, 21, 15, '#1A1A1A', 'left', true)

            // 左下关卡出处
            ctx.save()
            ctx.font = '11.5px "PingFang SC", "Microsoft YaHei", sans-serif'
            ctx.fillStyle = '#94A3B8'
            ctx.textAlign = 'left'
            ctx.textBaseline = 'middle'
            ctx.fillText(p.levelTitle || '每日搬砖 · 第 1 关', 26, curY + h - 18)
            ctx.restore()
          }
          curY += h + 12
        }
      }
    } else {
      // 战绩 Tab
      if (this.records.length === 0) {
        const empH = 170
        ctx.save()
        roundRectPath(ctx, 12, curY, W - 24, empH, 18)
        ctx.fillStyle = '#E6F7ED'
        ctx.fill()
        ctx.lineWidth = 1.6
        ctx.strokeStyle = '#1A1A1A'
        ctx.stroke()
        ctx.restore()
        drawTextCenter(ctx, '🏆', W / 2, curY + 62, 38, '#F59E0B', false)
        drawWrappedText(ctx, '还没有通关战绩，快去开启第一局每日搬砖吧！', 34, curY + 106, W - 68, 19, 13, '#334155', 'center', true)
        curY += empH + 16
      } else {
        for (let i = 0; i < this.records.length; i++) {
          const item = this.records[i]
          const h = 76
          if (curY + h >= listY && curY <= H) {
            drawCartoonBox(ctx, 12, curY, W - 24, h, 14, '#FFFFFF', '#1A1A1A', '#1A1A1A', 3)
            ctx.save()
            ctx.font = 'bold 14px "PingFang SC", "Microsoft YaHei", sans-serif'
            ctx.fillStyle = '#1A1A1A'
            ctx.textAlign = 'left'
            ctx.textBaseline = 'middle'
            ctx.fillText(`🏆 第 ${item.level} 层 · ${item.mode === 'daily' ? '每日搬砖' : '盖楼模式'}`, 26, curY + 26)
            ctx.font = '12px "PingFang SC", "Microsoft YaHei", sans-serif'
            ctx.fillStyle = '#64748B'
            ctx.fillText(`用时 ${storage.formatDuration(item.durationSec)} · 共 ${item.steps} 步`, 26, curY + 52)
            ctx.textAlign = 'right'
            ctx.fillText(formatDateTime(item.clearedAt), W - 26, curY + 26)
            ctx.restore()
          }
          curY += h + 10
        }
      }
    }

    const totalH = (curY + this.scrollY) - listY
    this.maxScroll = Math.max(0, totalH - listH)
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

module.exports = RecordsScene
