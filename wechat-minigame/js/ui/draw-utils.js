/**
 * Canvas 2D 卡通 3D 粗描边绘制工具 + 点击命中区域管理器 + 微信原生键盘输入封装
 */

function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + rr, y)
  ctx.arcTo(x + w, y, x + w, y + h, rr)
  ctx.arcTo(x + w, y + h, x, y + h, rr)
  ctx.arcTo(x, y + h, x, y, rr)
  ctx.arcTo(x, y, x + w, y, rr)
  ctx.closePath()
}

/**
 * 绘制带底部 3D 厚度与粗黑描边的卡通按钮/卡片
 */
function drawCartoonBox(ctx, x, y, w, h, r, fill, borderColor, bottomColor, bottomDepth) {
  const depth = bottomDepth === undefined ? 4 : bottomDepth
  const stroke = borderColor || '#1A1A1A'
  if (depth > 0) {
    roundRectPath(ctx, x, y + depth, w, h, r)
    ctx.fillStyle = bottomColor || '#1A1A1A'
    ctx.fill()
    ctx.lineWidth = 2
    ctx.strokeStyle = stroke
    ctx.stroke()
  }
  roundRectPath(ctx, x, y, w, h, r)
  ctx.fillStyle = fill
  ctx.fill()
  ctx.lineWidth = 2
  ctx.strokeStyle = stroke
  ctx.stroke()
}

function drawPill(ctx, x, y, w, h, fill, strokeColor, lineWidth) {
  roundRectPath(ctx, x, y, w, h, h / 2)
  ctx.fillStyle = fill
  ctx.fill()
  if (strokeColor) {
    ctx.lineWidth = lineWidth || 2
    ctx.strokeStyle = strokeColor
    ctx.stroke()
  }
}

function drawTextCenter(ctx, text, cx, cy, fontSize, color, bold) {
  let str = String(text)
  ctx.font = `${bold ? 'bold ' : ''}${fontSize}px sans-serif`
  ctx.fillStyle = color || '#1A1A1A'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  let drawX = cx
  if (str.indexOf('\uFE0F') >= 0) {
    // 兼容鸿蒙/安卓 Skia Canvas：U+FE0F 变体选择符会被计入额外右侧占位宽度，导致单图标居中偏左、图文混排间隙过大
    const refW = ctx.measureText('🎨').width
    const stripped = str.replace(/\uFE0F/g, '')
    if (Array.from(stripped).length === 1) {
      const actualW = ctx.measureText(str).width
      if (actualW > refW + 1) {
        drawX = cx + (actualW - refW) * 0.5
      }
    } else {
      const probeExtra = ctx.measureText('🏛️').width - refW
      if (probeExtra > 2) {
        str = str.replace(/\uFE0F /g, '\uFE0F')
      }
    }
  }
  ctx.fillText(str, drawX, cy)
}

function wrapTextLines(ctx, text, maxW, fontSize, bold) {
  ctx.font = `${bold ? 'bold ' : ''}${fontSize}px sans-serif`
  const paragraphs = String(text || '').split('\n')
  const lines = []
  for (let p = 0; p < paragraphs.length; p++) {
    const chars = Array.from(paragraphs[p])
    let line = ''
    for (let i = 0; i < chars.length; i++) {
      const test = line + chars[i]
      if (ctx.measureText(test).width > maxW && line.length > 0) {
        lines.push(line)
        line = chars[i]
      } else {
        line = test
      }
    }
    if (line || chars.length === 0) lines.push(line)
  }
  return lines
}

function measureWrappedTextHeight(ctx, text, maxW, lineH, fontSize, bold) {
  const lines = wrapTextLines(ctx, text, maxW, fontSize, bold)
  return lines.length * lineH
}

function drawWrappedText(ctx, text, x, y, maxW, lineH, fontSize, color, align, bold) {
  const lines = wrapTextLines(ctx, text, maxW, fontSize, bold)
  ctx.fillStyle = color || '#1A1A1A'
  const textAlign = align || 'left'
  ctx.textAlign = textAlign
  ctx.textBaseline = 'top'
  const drawX = textAlign === 'center' ? (x + maxW / 2) : (textAlign === 'right' ? (x + maxW) : x)
  let curY = y
  for (let i = 0; i < lines.length; i++) {
    ctx.fillText(lines[i], drawX, curY)
    curY += lineH
  }
  return curY
}

class HitRegionManager {
  constructor() {
    this.regions = []
  }
  clear() {
    this.regions.length = 0
  }
  add(id, x, y, w, h, onTap, data) {
    this.regions.push({ id, x, y, w, h, onTap, data })
  }
  dispatchTap(x, y) {
    // 后绘制在上层，倒序命中
    for (let i = this.regions.length - 1; i >= 0; i--) {
      const r = this.regions[i]
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
        if (r.onTap) r.onTap(r.data, r)
        return true
      }
    }
    return false
  }
}

/**
 * 封装微信小游戏原生键盘输入（用于夸夸换道具、修改昵称、修改对象称呼、输入 PK 房间号）
 */
function openNativeKeyboard(defaultValue, maxLength, confirmText, onConfirm, onCancel) {
  let done = false
  const cleanup = () => {
    wx.offKeyboardConfirm(handleConfirm)
    wx.offKeyboardComplete(handleComplete)
  }
  const handleConfirm = (res) => {
    if (done) return
    done = true
    cleanup()
    wx.hideKeyboard()
    if (onConfirm) onConfirm(res.value || '')
  }
  const handleComplete = (res) => {
    if (done) return
    done = true
    cleanup()
    if (onCancel) onCancel(res.value || '')
  }
  wx.onKeyboardConfirm(handleConfirm)
  wx.onKeyboardComplete(handleComplete)
  wx.showKeyboard({
    defaultValue: defaultValue || '',
    maxLength: maxLength || 60,
    multiple: false,
    confirmHold: false,
    confirmType: confirmText || 'done'
  })
}

module.exports = {
  roundRectPath,
  drawCartoonBox,
  drawPill,
  drawTextCenter,
  wrapTextLines,
  measureWrappedTextHeight,
  drawWrappedText,
  HitRegionManager,
  openNativeKeyboard
}
