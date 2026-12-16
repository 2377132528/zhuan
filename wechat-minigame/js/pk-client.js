/**
 * 好友 1v1 在线 PK 网络客户端（支持对接 uniCloud URL 化 HTTP 接口）
 */
const { PK_API_BASE } = require('./config.js')

function callPkApi(method, payload) {
  return new Promise((resolve, reject) => {
    if (!PK_API_BASE) {
      reject(new Error('请先在 js/config.js 配置 uniCloud 云对象 URL 化地址（PK_API_BASE）'))
      return
    }
    const url = `${PK_API_BASE.replace(/\/$/, '')}/${method}`
    wx.request({
      url,
      method: 'POST',
      data: payload || {},
      header: { 'content-type': 'application/json' },
      success(res) {
        if (res.statusCode >= 200 && res.statusCode < 300 && res.data) {
          resolve(res.data)
        } else {
          reject(new Error(`HTTP ${res.statusCode}`))
        }
      },
      fail(err) {
        reject(err)
      }
    })
  })
}

module.exports = {
  isPkConfigured() {
    return !!PK_API_BASE
  },
  createPkRoom(payload) { return callPkApi('createPkRoom', payload) },
  joinPkRoom(payload) { return callPkApi('joinPkRoom', payload) },
  getPkRoom(payload) { return callPkApi('getPkRoom', payload) },
  startPkMatch(payload) { return callPkApi('startPkMatch', payload) },
  syncPkProgress(payload) { return callPkApi('syncPkProgress', payload) },
  leavePkRoom(payload) { return callPkApi('leavePkRoom', payload) }
}
