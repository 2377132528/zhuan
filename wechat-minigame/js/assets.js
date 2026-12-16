/**
 * Canvas 2D 图片资源预加载与内存缓存（wx.createImage）
 */
const { getBrickImagePath } = require('./collection.js')

const imageCache = new Map()

function getBrickImage(brickId) {
  const path = getBrickImagePath(brickId)
  if (!path) return null
  let entry = imageCache.get(path)
  if (!entry) {
    const img = wx.createImage()
    entry = { img, loaded: false }
    img.onload = () => { entry.loaded = true }
    img.onerror = () => { entry.loaded = false }
    img.src = path
    imageCache.set(path, entry)
  }
  return entry.loaded ? entry.img : null
}

function preloadBricks(bricks) {
  for (let i = 0; i < bricks.length; i++) {
    getBrickImage(bricks[i].id)
  }
}

module.exports = {
  getBrickImage,
  preloadBricks
}
