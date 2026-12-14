"use strict";
const common_vendor = require("../common/vendor.js");
class PraiseCheckResult extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          passed: { type: Boolean, optional: false },
          message: { type: String, optional: false }
        };
      },
      name: "PraiseCheckResult"
    };
  }
  constructor(options, metadata = PraiseCheckResult.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.passed = this.__props__.passed;
    this.message = this.__props__.message;
    delete this.__props__;
  }
}
const PRAISE_KEYWORDS = [
  "帅",
  "好",
  "棒",
  "厉害",
  "爱",
  "喜欢",
  "聪明",
  "温柔",
  "体贴",
  "贴心",
  "暖",
  "可爱",
  "优秀",
  "完美",
  "最好",
  "第一",
  "宠",
  "甜",
  "开心",
  "幸福",
  "才华",
  "靠谱",
  "负责",
  "辛苦",
  "感谢",
  "谢谢",
  "夸",
  "满分",
  "绝了",
  "无敌",
  "天才",
  "大神",
  "牛",
  "赞",
  "么么",
  "亲亲",
  "抱抱",
  "超级",
  "超棒",
  "迷人",
  "大方",
  "细心",
  "浪漫",
  "有趣",
  "幽默",
  "乖",
  "宝贝",
  "老公",
  "男朋友",
  "对象",
  "最爱",
  "想你",
  "好看",
  "伟大",
  "万能",
  "真行",
  "真香",
  "神仙",
  "宝藏",
  "心动",
  "爱你",
  "太会了",
  "有才",
  "厉害死",
  "满分男友",
  "绝世"
];
const NEGATIVE_KEYWORDS = [
  "讨厌",
  "烦",
  "丑",
  "笨",
  "傻",
  "坏",
  "猪",
  "滚",
  "垃圾",
  "敷衍",
  "不夸",
  "略略略",
  "差劲",
  "气死"
];
const REJECT_EMPTY_TIPS = [
  "字还没打完呢，快夸夸对象才能领道具哦 🥺",
  "至少写 4 个字嘛，不要这么小气呀 💕"
];
const REJECT_GIBBERISH_TIPS = [
  "哼！拿重复字或乱码敷衍我是不给道具的 😤",
  "抓到一只敷衍的周宝！认真夸一句嘛 🥺"
];
const REJECT_NO_PRAISE_TIPS = [
  "嗯？这句话里没感受到夸夸的诚意哦，再夸甜一点嘛 😤💕",
  "不够甜！多加点“帅、好、棒、爱你”之类的彩虹屁吧 🌈",
  "对象听完摇了摇头：这句不算夸我，重新说一句好听的！😜"
];
const PASS_TIPS = [
  "嘻嘻，嘴真甜！免费道具双手奉上 🎁",
  "对象听完心花怒放，立刻赏你一个道具 💕",
  "彩虹屁达标！周宝继续大杀四方吧 ✨",
  "哇被周宝夸了！这波道具必须安排上 🎉"
];
const DEFAULT_VICTORY_MESSAGES = [
  "周宝太厉害啦！轻轻一滑就全消完了，奖励一个大大的抱抱 💕",
  "哇塞！不愧是我家最聪明的周宝，这关简直拿捏得死死的 ✨",
  "通关成功！今天也是被周宝的智慧折服的一天，爱你哟 🥰",
  "恭喜周宝完美清屏！记得截图找对象兑换奶茶或贴贴 🧋💗",
  "什么高难度砖了个砖，在周宝面前都是小菜一碟！满分通关 🏆"
];
const COMBO_TEXTS = [
  "不错哦~",
  "手速好快 ✨",
  "周宝好棒 💕",
  "连消大师 🔥",
  "太强啦周宝！👑",
  "无人能挡 💫"
];
function getPropDisplayName(propKey) {
  if (propKey == "undo")
    return "撤回一步";
  if (propKey == "hint")
    return "智能提示";
  if (propKey == "shuffle")
    return "打乱洗牌";
  if (propKey == "eliminate")
    return "魔法消一对";
  return "神秘道具";
}
function isGibberishOrRepeated(text) {
  if (text.length == 0) {
    return true;
  }
  let sameCount = 0;
  const firstChar = text.charAt(0);
  for (let i = 0; i < text.length; i++) {
    if (text.charAt(i) == firstChar) {
      sameCount++;
    }
  }
  if (sameCount >= text.length - 1) {
    return true;
  }
  let hasWordChar = false;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    const isChinese = code >= 19968 && code <= 40869;
    const isUpper = code >= 65 && code <= 90;
    const isLower = code >= 97 && code <= 122;
    if (isChinese || isUpper || isLower) {
      hasWordChar = true;
      break;
    }
  }
  return !hasWordChar;
}
function validatePraise(rawText, lastPraise) {
  const text = rawText.trim();
  if (text.length < 4) {
    const tip = REJECT_EMPTY_TIPS[text.length % REJECT_EMPTY_TIPS.length];
    return new PraiseCheckResult({ passed: false, message: tip });
  }
  if (lastPraise.length > 0 && text == lastPraise.trim()) {
    return new PraiseCheckResult({
      passed: false,
      message: "这句刚刚夸过啦！不许复制粘贴，换个新花样夸夸我嘛 😉"
    });
  }
  if (isGibberishOrRepeated(text)) {
    const tip = REJECT_GIBBERISH_TIPS[text.length % REJECT_GIBBERISH_TIPS.length];
    return new PraiseCheckResult({ passed: false, message: tip });
  }
  for (let i = 0; i < NEGATIVE_KEYWORDS.length; i++) {
    if (text.indexOf(NEGATIVE_KEYWORDS[i]) >= 0) {
      return new PraiseCheckResult({
        passed: false,
        message: `竟然敢说“${NEGATIVE_KEYWORDS[i]}”？！不给道具，快重新好好夸我 😤`
      });
    }
  }
  let hasPraise = false;
  for (let i = 0; i < PRAISE_KEYWORDS.length; i++) {
    if (text.indexOf(PRAISE_KEYWORDS[i]) >= 0) {
      hasPraise = true;
      break;
    }
  }
  if (!hasPraise) {
    const idx = text.length % REJECT_NO_PRAISE_TIPS.length;
    return new PraiseCheckResult({
      passed: false,
      message: REJECT_NO_PRAISE_TIPS[idx]
    });
  }
  const okIdx = text.length % PASS_TIPS.length;
  return new PraiseCheckResult({
    passed: true,
    message: PASS_TIPS[okIdx]
  });
}
exports.COMBO_TEXTS = COMBO_TEXTS;
exports.DEFAULT_VICTORY_MESSAGES = DEFAULT_VICTORY_MESSAGES;
exports.getPropDisplayName = getPropDisplayName;
exports.validatePraise = validatePraise;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/praise-validator.js.map
