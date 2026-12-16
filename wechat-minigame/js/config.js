/**
 * 小游戏全局配置
 * 若需启用好友在线 1v1 PK 云端联机，请在 uniCloud 控制台为 zhoubao-game 开启「云对象 URL 化」，
 * 并将生成的 HTTP 地址填到下方 PK_API_BASE（需同步添加到微信小游戏后台 request 合法域名）。
 */
module.exports = {
  APP_TITLE: '周宝的砖了个砖',
  PK_API_BASE: 'https://env-00jy6t6g3tlx.dev-hz.cloudbasefunction.cn/zhoubao-game', // 例如 'https://env-00jy6t6g3tlx.dev-hz.cloudbasefunction.cn/zhoubao-game'
  TARGET_FPS: 60
}
