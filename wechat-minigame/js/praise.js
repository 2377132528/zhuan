/**
 * 夸夸换道具校验器 & 专属甜蜜文案（支持自定义对象称呼）
 */

const PRAISE_KEYWORDS = [
  '帅', '好', '棒', '厉害', '爱', '喜欢', '聪明', '温柔', '体贴', '贴心',
  '暖', '可爱', '优秀', '完美', '最好', '第一', '宠', '甜', '开心', '幸福',
  '才华', '靠谱', '负责', '辛苦', '感谢', '谢谢', '夸', '满分', '绝了', '无敌',
  '天才', '大神', '牛', '赞', '么么', '亲亲', '抱抱', '超级', '超棒', '迷人',
  '大方', '细心', '浪漫', '有趣', '幽默', '乖', '宝贝', '老公', '男朋友', '对象',
  '最爱', '想你', '好看', '伟大', '万能', '真行', '真香', '神仙', '宝藏', '心动',
  '爱你', '太会了', '有才', '厉害死', '满分男友', '绝世'
]

const NEGATIVE_KEYWORDS = [
  '讨厌', '烦', '丑', '笨', '傻', '坏', '猪', '滚', '垃圾', '敷衍', '不夸', '略略略', '差劲', '气死'
]

const PASS_TIPS = [
  '嘻嘻，嘴真甜！免费道具双手奉上 🎁',
  '对象听完心花怒放，立刻赏你一个道具 💕',
  '彩虹屁达标！继续大杀四方吧 ✨',
  '哇被夸啦！这波道具必须安排上 🎉'
]

const DEFAULT_VICTORY_MESSAGES = [
  '太厉害啦！轻轻一滑就全消完了，奖励一个大大的抱抱 💕',
  '哇塞！不愧是我家最聪明的宝贝，这关简直拿捏得死死的 ✨',
  '通关成功！今天也是被你的智慧折服的一天，爱你哟 🥰',
  '恭喜完美清屏！记得截图找对象兑换奶茶或贴贴 🧋💗',
  '什么高难度砖了个砖，在你面前都是小菜一碟！满分通关 🏆'
]

const COMBO_TEXTS = ['不错哦~', '手速好快 ✨', '好棒呀 💕', '连消大师 🔥', '太强啦！👑', '无人能挡 💫']

function getPropDisplayName(propKey) {
  if (propKey === 'undo') return '撤回一步'
  if (propKey === 'hint') return '智能提示'
  if (propKey === 'shuffle') return '打乱洗牌'
  if (propKey === 'eliminate') return '魔法消一对'
  if (propKey === 'revive') return '续命+90秒'
  return '神秘道具'
}

function isGibberishOrRepeated(text) {
  if (!text) return true
  let sameCount = 0
  const first = text.charAt(0)
  for (let i = 0; i < text.length; i++) {
    if (text.charAt(i) === first) sameCount++
  }
  if (sameCount >= text.length - 1) return true
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i)
    if ((code >= 0x4e00 && code <= 0x9fa5) || (code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
      return false
    }
  }
  return true
}

function validatePraise(rawText, lastPraise, partnerName) {
  const text = (rawText || '').trim()
  const target = (partnerName || '').trim() || '对象'
  if (text.length < 4) {
    return { passed: false, message: `字还没打完呢，快认真夸夸${target}（至少4个字）才能领道具哦 🥺` }
  }
  if (lastPraise && text === lastPraise.trim()) {
    return { passed: false, message: `这句刚刚夸过${target}啦！不许复制粘贴，换个新花样嘛 😉` }
  }
  if (isGibberishOrRepeated(text)) {
    return { passed: false, message: '哼！拿重复字或乱码敷衍是不给道具的 😤' }
  }
  for (let i = 0; i < NEGATIVE_KEYWORDS.length; i++) {
    if (text.indexOf(NEGATIVE_KEYWORDS[i]) >= 0) {
      return { passed: false, message: `竟然敢说${target}“${NEGATIVE_KEYWORDS[i]}”？！快重新好好夸 😤` }
    }
  }
  let matched = false
  if (target !== '对象' && text.indexOf(target) >= 0 && text.length >= 6) matched = true
  for (let i = 0; i < PRAISE_KEYWORDS.length && !matched; i++) {
    if (text.indexOf(PRAISE_KEYWORDS[i]) >= 0) matched = true
  }
  if (!matched) {
    return { passed: false, message: `嗯？这句话里没感受到夸夸${target}的诚意哦，多加点“帅、好、棒、爱你”吧 😜` }
  }
  return { passed: true, message: PASS_TIPS[text.length % PASS_TIPS.length] }
}

module.exports = {
  DEFAULT_VICTORY_MESSAGES,
  COMBO_TEXTS,
  getPropDisplayName,
  validatePraise
}
