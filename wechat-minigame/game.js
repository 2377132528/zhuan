/**
 * 《周宝的砖了个砖》微信原生小游戏主入口
 * 纯 Canvas 2D requestAnimationFrame 60/120Hz 满帧直绘，零 JSBridge setData 瓶颈
 */
const HomeScene = require('./js/scenes/home-scene.js')
const GameScene = require('./js/scenes/game-scene.js')
const PkScene = require('./js/scenes/pk-scene.js')
const RecordsScene = require('./js/scenes/records-scene.js')
const storage = require('./js/storage.js')

const canvas = wx.createCanvas()
const ctx = canvas.getContext('2d')

// 开启 120Hz 高刷渲染（不支持高刷的设备会自动安全回退至 60fps）
function enableHighRefreshRate() {
  if (wx.setPreferredFramesPerSecond) {
    try {
      wx.setPreferredFramesPerSecond(120)
    } catch (e) {}
  }
}
enableHighRefreshRate()
if (wx.onShow) {
  wx.onShow(() => {
    enableHighRefreshRate()
  })
}

const winInfo = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync()
const dpr = winInfo.pixelRatio || 2
const screenW = winInfo.windowWidth || 375
const screenH = winInfo.windowHeight || 667
const topSafe = (winInfo.statusBarHeight || 24) + 4

canvas.width = Math.round(screenW * dpr)
canvas.height = Math.round(screenH * dpr)
ctx.scale(dpr, dpr)

const app = {
  width: screenW,
  height: screenH,
  topSafe,
  dpr,
  currentPkRoomCode: '',
  scenes: {},
  currentScene: null,

  goScene(name, params) {
    if (this.currentScene && this.currentScene.onLeave) {
      this.currentScene.onLeave()
    }
    this.currentScene = this.scenes[name]
    if (this.currentScene && this.currentScene.onEnter) {
      this.currentScene.onEnter(params || {})
    }
  }
}

app.scenes.home = new HomeScene(app)
app.scenes.game = new GameScene(app)
app.scenes.pk = new PkScene(app)
app.scenes.records = new RecordsScene(app)

// 检查是否通过好友 PK 分享卡片进入
const launchOpt = wx.getLaunchOptionsSync ? wx.getLaunchOptionsSync() : {}
if (launchOpt && launchOpt.query && launchOpt.query.pkRoom) {
  app.goScene('pk', { roomCode: launchOpt.query.pkRoom })
} else {
  app.goScene('home')
}

// 微信转发菜单支持
if (wx.showShareMenu) {
  wx.showShareMenu({ withShareTicket: true })
}
if (wx.onShareAppMessage) {
  wx.onShareAppMessage(() => {
    const nick = storage.getDisplayNickname()
    if (app.currentPkRoomCode) {
      return {
        title: `⚔️ ${nick} 邀请你来砖了个砖 1v1 PK！房间号 ${app.currentPkRoomCode}`,
        query: `pkRoom=${app.currentPkRoomCode}`
      }
    }
    return {
      title: `🧱 来玩《周宝的砖了个砖》，看看你能盖到第几层豪宅！`,
      query: ''
    }
  })
}

// 自动版本更新提示
if (wx.getUpdateManager) {
  try {
    const um = wx.getUpdateManager()
    um.onUpdateReady(() => {
      wx.showModal({
        title: '发现新版本',
        content: '新版本已准备好，是否立即重启更新？',
        success(res) {
          if (res.confirm) um.applyUpdate()
        }
      })
    })
  } catch (e) {}
}

// 统一触摸事件分发（直接逻辑像素坐标 + 完整多点触控数组用于双指缩放）
wx.onTouchStart((e) => {
  if (!e.touches || e.touches.length === 0) return
  const t = e.touches[0]
  if (app.currentScene && app.currentScene.onTouchStart) {
    app.currentScene.onTouchStart(t.clientX, t.clientY, e.touches)
  }
})

wx.onTouchMove((e) => {
  if (!e.touches || e.touches.length === 0) return
  const t = e.touches[0]
  if (app.currentScene && app.currentScene.onTouchMove) {
    app.currentScene.onTouchMove(t.clientX, t.clientY, e.touches)
  }
})

wx.onTouchEnd((e) => {
  const t = (e.changedTouches && e.changedTouches[0]) || null
  if (app.currentScene && app.currentScene.onTouchEnd) {
    app.currentScene.onTouchEnd(t ? t.clientX : 0, t ? t.clientY : 0, e.touches || [])
  }
})

wx.onTouchCancel(() => {
  if (app.currentScene && app.currentScene.onTouchCancel) {
    app.currentScene.onTouchCancel()
  }
})

// 60/120fps 主渲染循环
let lastTime = Date.now()
function loop() {
  const now = Date.now()
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
  lastTime = now

  if (app.currentScene) {
    if (app.currentScene.update) app.currentScene.update(dt)
    if (app.currentScene.render) app.currentScene.render(ctx)
  }
  requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
