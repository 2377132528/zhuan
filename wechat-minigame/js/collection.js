/**
 * 砖块图鉴（133 款高清贴纸：软萌全套/奶油小熊/Jellycat/星星人/Q版麻将）& 8 套壁纸图鉴（9碎片兑换）
 */

const STORAGE_KEY = 'zhoubao_mg_collection_v1'
const THEME_KEY = 'zhoubao_mg_theme_v1'

function getBrickImagePath(id) {
  if (!id) return ''
  if (id.startsWith('c') || id.startsWith('j') || id.startsWith('s') || id.startsWith('k')) {
    return `static/cute/${id}.png`
  }
  if (id.startsWith('m')) {
    return `static/mahjong/${id}.png`
  }
  return ''
}

const CUTE_BRICKS = [
  { id: 'c01', name: '蝴蝶结熊', icon: '🧸', bg: '#FFF9F2', border: '#E8B896', isDefault: true },
  { id: 'c02', name: '波点比熊', icon: '🐶', bg: '#FFF5F7', border: '#F48FB1', isDefault: true },
  { id: 'c03', name: '粉红兔兔', icon: '🐰', bg: '#FFF0F5', border: '#F06292', isDefault: true },
  { id: 'c04', name: '苹果熊猫', icon: '🐼', bg: '#F8FAFC', border: '#94A3B8', isDefault: true },
  { id: 'c05', name: '鸭鸭水豚', icon: '🦫', bg: '#FEF7EC', border: '#D49A6A', isDefault: true },
  { id: 'c06', name: '苹果企鹅', icon: '🐧', bg: '#F1F5F9', border: '#64748B', isDefault: true },
  { id: 'c07', name: '香蕉小象', icon: '🐘', bg: '#EFF6FF', border: '#60A5FA', isDefault: true },
  { id: 'c08', name: '小鱼三花', icon: '🐱', bg: '#FFF7ED', border: '#FB923C', isDefault: true },
  { id: 'c09', name: '贝雷绵羊', icon: '🐑', bg: '#F0FDF4', border: '#4ADE80', isDefault: true },
  { id: 'c10', name: '毛线粉猪', icon: '🐷', bg: '#FDF2F8', border: '#F472B6', isDefault: true },
  { id: 'c11', name: '微笑柴犬', icon: '🐕', bg: '#FFFBEB', border: '#F59E0B', isDefault: true },
  { id: 'c12', name: '睡帽考拉', icon: '🐨', bg: '#EEF2FF', border: '#818CF8', isDefault: true },
  { id: 'c13', name: '星星狐狸', icon: '🦊', bg: '#FFF4E6', border: '#FB923C', isDefault: true },
  { id: 'c14', name: '草莓小熊', icon: '🐻', bg: '#FFF5F5', border: '#F87171', isDefault: true },
  { id: 'c15', name: '皇冠小狮', icon: '🦁', bg: '#FEF9C3', border: '#EAB308', isDefault: true },
  { id: 'c16', name: '派对花狗', icon: '🐾', bg: '#FFF1F2', border: '#FB7185', isDefault: true },
  { id: 'c17', name: '菠萝小猴', icon: '🐵', bg: '#FEF3C7', border: '#D97706', isDefault: true },
  { id: 'c18', name: '眼罩萌妹', icon: '👧', bg: '#FCE7F3', border: '#EC4899', isDefault: true },
  { id: 'c19', name: '小熊煎蛋', icon: '🍳', bg: '#FFFBEB', border: '#F59E0B', isDefault: true },
  { id: 'c20', name: '草莓糖葫', icon: '🍓', bg: '#FFE4E6', border: '#F43F5E', isDefault: true },
  { id: 'c21', name: '猫爪雪糕', icon: '🍦', bg: '#FDF2F8', border: '#F472B6', isDefault: true },
  { id: 'c22', name: '微笑包子', icon: '🥟', bg: '#FFFDF7', border: '#D6B89C', isDefault: true },
  { id: 'c23', name: '乖巧饺子', icon: '🥟', bg: '#FEFCE8', border: '#D4B46A', isDefault: true },
  { id: 'c24', name: '黑糖波霸', icon: '🧋', bg: '#FAF3EB', border: '#B48356', isDefault: true },
  { id: 'c25', name: '毛绒吐司', icon: '🍞', bg: '#FEF6EB', border: '#D49A6A', isDefault: true },
  { id: 'c26', name: '开心薯条', icon: '🍟', bg: '#FEF2F2', border: '#EF4444', isDefault: true },
  { id: 'c27', name: '闪亮可颂', icon: '🥐', bg: '#FFF7ED', border: '#EA580C', isDefault: true },
  { id: 'c28', name: '爱心蛋糕', icon: '🎂', bg: '#FDF2F8', border: '#EC4899', isDefault: true },
  { id: 'c29', name: '甜心猫糕', icon: '🍰', bg: '#FFF5F7', border: '#FB7185', isDefault: true },
  { id: 'c30', name: '薄荷树莓', icon: '🧁', bg: '#ECFDF5', border: '#34D399', isDefault: true },
  { id: 'c31', name: '猫咪华夫', icon: '🧇', bg: '#FEF3C7', border: '#D97706', isDefault: true },
  { id: 'c32', name: '猫猫甜筒', icon: '🍨', bg: '#FFF0F6', border: '#F472B6', isDefault: true },
  { id: 'c33', name: '流心曲奇', icon: '🍪', bg: '#FAF0E6', border: '#B47B48', isDefault: true },
  { id: 'c34', name: '小熊热狗', icon: '🌭', bg: '#FFF7ED', border: '#F97316', isDefault: true },
  { id: 'c35', name: '眼镜虾寿', icon: '🍣', bg: '#EFF6FF', border: '#60A5FA', isDefault: true },
  { id: 'c36', name: '可可熊糕', icon: '🍫', bg: '#F5ECE6', border: '#8D5B4C', isDefault: true }
]

const BEAR_BRICKS = [
  { id: 'k01', name: '小花奶油熊', icon: '🐻', bg: '#FFFDF7', border: '#E2B887', isDefault: true },
  { id: 'k02', name: '草莓T恤熊', icon: '🍓', bg: '#FFF5F7', border: '#F48FB1', isDefault: true },
  { id: 'k03', name: '雨衣波点熊', icon: '🧥', bg: '#F8FAFC', border: '#94A3B8', isDefault: true },
  { id: 'k04', name: '卷发背带熊', icon: '🪮', bg: '#EFF6FF', border: '#60A5FA', isDefault: true },
  { id: 'k05', name: '遛狗卫衣熊', icon: '🐶', bg: '#FFF9F2', border: '#D49A6A', isDefault: true },
  { id: 'k06', name: '草莓帽裙熊', icon: '🍰', bg: '#FFF0F5', border: '#FB7185', isDefault: true },
  { id: 'k07', name: '原味毛绒熊', icon: '🧸', bg: '#FEF6EB', border: '#C99663', isDefault: true },
  { id: 'k08', name: '抱娃礼服熊', icon: '🎀', bg: '#F1F5F9', border: '#64748B', isDefault: true },
  { id: 'k09', name: '蓬蓬纱裙熊', icon: '🩰', bg: '#FFFDF9', border: '#E8B896', isDefault: true },
  { id: 'k10', name: '黑裙发带熊', icon: '🖤', bg: '#F8FAFC', border: '#475569', isDefault: true },
  { id: 'k11', name: '粉裙拎包熊', icon: '👜', bg: '#FDF2F8', border: '#F472B6', isDefault: true },
  { id: 'k12', name: '水手贝雷熊', icon: '⚓', bg: '#EFF6FF', border: '#60A5FA', isDefault: true },
  { id: 'k13', name: '鸭鸭雨衣熊', icon: '🐥', bg: '#FEFCE8', border: '#EAB308', isDefault: true },
  { id: 'k14', name: '草莓睡衣熊', icon: '🛏️', bg: '#FFF0F5', border: '#F472B6', isDefault: true },
  { id: 'k15', name: '紫衣奶茶熊', icon: '🧋', bg: '#FAF5FF', border: '#A855F7', isDefault: true },
  { id: 'k16', name: '大厨蛋糕熊', icon: '🧁', bg: '#FFFBEB', border: '#F59E0B', isDefault: true },
  { id: 'k17', name: '兔耳背带熊', icon: '🐰', bg: '#FDF2F8', border: '#EC4899', isDefault: true },
  { id: 'k18', name: '薄荷雏菊熊', icon: '🌼', bg: '#ECFDF5', border: '#34D399', isDefault: true },
  { id: 'k19', name: '红条针织熊', icon: '🧶', bg: '#FEF2F2', border: '#F87171', isDefault: true },
  { id: 'k20', name: '皇冠公主熊', icon: '👑', bg: '#FFF7ED', border: '#FB923C', isDefault: true },
  { id: 'k21', name: '粉嫩芭蕾熊', icon: '🩰', bg: '#FCE7F3', border: '#F472B6', isDefault: true },
  { id: 'k22', name: '围巾耳罩熊', icon: '🧣', bg: '#FAF3EB', border: '#B47B48', isDefault: true },
  { id: 'k23', name: '牛仔背包熊', icon: '🎒', bg: '#EFF6FF', border: '#3B82F6', isDefault: true },
  { id: 'k24', name: '小蜜蜂熊', icon: '🐝', bg: '#FEF9C3', border: '#CA8A04', isDefault: true },
  { id: 'k25', name: '草帽雪糕熊', icon: '🍦', bg: '#FFFBEB', border: '#F59E0B', isDefault: true },
  { id: 'k26', name: '眼镜读书熊', icon: '📖', bg: '#FAF6F0', border: '#B48356', isDefault: true },
  { id: 'k27', name: '猫耳卫衣熊', icon: '🐱', bg: '#FFF0F6', border: '#EC4899', isDefault: true },
  { id: 'k28', name: '抱星睡衣熊', icon: '⭐', bg: '#F0F9FF', border: '#38BDF8', isDefault: true },
  { id: 'k29', name: '樱桃红结熊', icon: '🍒', bg: '#FFE4E6', border: '#F43F5E', isDefault: true }
]

const JELLYCAT_BRICKS = [
  { id: 'j01', name: '毛绒草莓塔', icon: '🍓', bg: '#FFF5F7', border: '#FB7185', isDefault: true },
  { id: 'j02', name: '毛绒薯条', icon: '🍟', bg: '#FEF2F2', border: '#EF4444', isDefault: true },
  { id: 'j03', name: '毛绒泡芙塔', icon: '🧁', bg: '#FFFBEB', border: '#F59E0B', isDefault: true },
  { id: 'j04', name: '毛绒炸鸡腿', icon: '🍗', bg: '#FFEDD5', border: '#D97706', isDefault: true },
  { id: 'j05', name: '毛绒吐司', icon: '🍞', bg: '#FEF6EB', border: '#D49A6A', isDefault: true },
  { id: 'j06', name: '眼镜虾寿司', icon: '🍣', bg: '#EFF6FF', border: '#60A5FA', isDefault: true },
  { id: 'j07', name: '毛绒意面饺', icon: '🥟', bg: '#FEFCE8', border: '#CA8A04', isDefault: true },
  { id: 'j08', name: '毛绒肉桂卷', icon: '🥨', bg: '#FAF0E6', border: '#B47B48', isDefault: true },
  { id: 'j09', name: '毛绒千层', icon: '🍰', bg: '#FFFDF7', border: '#D49A6A', isDefault: true },
  { id: 'j10', name: '毛绒牛油果', icon: '🥑', bg: '#ECFCCB', border: '#65A30D', isDefault: true },
  { id: 'j11', name: '毛绒咖啡杯', icon: '☕', bg: '#FAF3EB', border: '#A16207', isDefault: true },
  { id: 'j12', name: '毛绒可颂', icon: '🥐', bg: '#FFF7ED', border: '#EA580C', isDefault: true },
  { id: 'j13', name: '毛绒甜甜圈', icon: '🍩', bg: '#FDF2F8', border: '#F472B6', isDefault: true },
  { id: 'j14', name: '毛绒云朵', icon: '☁️', bg: '#F0F9FF', border: '#7DD3FC', isDefault: true },
  { id: 'j15', name: '毛绒大草莓', icon: '🍓', bg: '#FFE4E6', border: '#F43F5E', isDefault: true },
  { id: 'j16', name: '毛绒仙人掌', icon: '🌵', bg: '#DCFCE7', border: '#22C55E', isDefault: true },
  { id: 'j17', name: '毛绒太阳', icon: '☀️', bg: '#FEF9C3', border: '#EAB308', isDefault: true },
  { id: 'j18', name: '毛绒水煮蛋', icon: '🥚', bg: '#FFFDF7', border: '#F59E0B', isDefault: true }
]

const STARKID_BRICKS = [
  { id: 's01', name: '围巾星星人', icon: '⭐', bg: '#FEF2F2', border: '#EF4444', isDefault: true },
  { id: 's02', name: '吐司星星人', icon: '🍞', bg: '#FFF7ED', border: '#F97316', isDefault: true },
  { id: 's03', name: '蜡烛星星人', icon: '🕯️', bg: '#FDF2F8', border: '#F472B6', isDefault: true },
  { id: 's04', name: '旅行星星人', icon: '🧳', bg: '#ECFDF5', border: '#10B981', isDefault: true },
  { id: 's05', name: '大厨星星人', icon: '👨‍🍳', bg: '#FFF5F7', border: '#FB7185', isDefault: true },
  { id: 's06', name: '泡泡糖星人', icon: '🫧', bg: '#FCE7F3', border: '#EC4899', isDefault: true },
  { id: 's07', name: '抱月星星人', icon: '🌙', bg: '#EFF6FF', border: '#60A5FA', isDefault: true },
  { id: 's08', name: '茶杯星星人', icon: '☕', bg: '#FDF2F8', border: '#F472B6', isDefault: true },
  { id: 's09', name: '棒棒糖星人', icon: '🍭', bg: '#FFE4E6', border: '#F43F5E', isDefault: true },
  { id: 's10', name: '雨衣星星人', icon: '☂️', bg: '#ECFEFF', border: '#06B6D4', isDefault: true },
  { id: 's11', name: '兔耳星星人', icon: '🐰', bg: '#FFF7ED', border: '#FB923C', isDefault: true },
  { id: 's12', name: '云枕星星人', icon: '☁️', bg: '#F0F9FF', border: '#38BDF8', isDefault: true },
  { id: 's13', name: '读书星星人', icon: '📖', bg: '#FEFCE8', border: '#EAB308', isDefault: true },
  { id: 's14', name: '礼盒星星人', icon: '🎁', bg: '#FEE2E2', border: '#EF4444', isDefault: true },
  { id: 's15', name: '皇冠星星人', icon: '👑', bg: '#FEF9C3', border: '#D97706', isDefault: true }
]

const MAHJONG_NAMES = [
  '红中', '发财', '白板', '东风', '南风', '西风', '北风',
  '一万', '二万', '三万', '四万', '五万', '六万', '七万', '八万', '九万',
  '一条', '二条', '三条', '四条', '五条', '六条', '七条', '八条', '九条',
  '一筒', '二筒', '三筒', '四筒', '五筒', '六筒', '七筒', '八筒', '九筒', '花牌'
]
const MAHJONG_BRICKS = MAHJONG_NAMES.map((name, idx) => ({
  id: `m${String(idx + 1).padStart(2, '0')}`,
  name,
  icon: '🀄',
  bg: '#FFFDF5',
  border: '#15803D',
  isDefault: true
}))

const ALL_BRICK_CATALOG = [
  ...CUTE_BRICKS,
  ...BEAR_BRICKS,
  ...JELLYCAT_BRICKS,
  ...STARKID_BRICKS,
  ...MAHJONG_BRICKS
]

const BRICK_THEMES = [
  { id: 'fruit', name: '软萌全套', preview: '🧸', iconId: 'c01' },
  { id: 'creambear', name: '奶油小熊', preview: '🐻', iconId: 'k06' },
  { id: 'jellycat', name: 'Jellycat', preview: '🍓', iconId: 'j01' },
  { id: 'starkid', name: '星星人', preview: '⭐', iconId: 's01' },
  { id: 'animal', name: '手绘萌宠', preview: '🐶', iconId: 'c02' },
  { id: 'dessert', name: '黏土甜品', preview: '🎂', iconId: 'c28' },
  { id: 'classic', name: '麻将风格', preview: '🀄', iconId: 'm01' },
  { id: 'qstyle', name: '精选混搭', preview: '🧁', iconId: 'c32' }
]

const WALLPAPER_CATALOG = [
  { id: 'wp_grass', name: '青草牧场（默认）', previewEmoji: '🌿🐑', pieceIcons: ['🌿', '🐑', '☁️', '🌼', '🏡', '☀️', '🦋', '🍀', '🌈'], pageBg: '#4CD07E', boardFrameBg: '#F5E6CA', boardStageBg: '#D9C4A1', isDefault: true },
  { id: 'wp_school', name: '羊羊开学季', previewEmoji: '🎒📚', pieceIcons: ['🎒', '📚', '✏️', '📐', '🖍️', '🏫', '🚌', '🍎', '🐑'], pageBg: '#F59E0B', boardFrameBg: '#FEF3C7', boardStageBg: '#E6CFA0', isDefault: false },
  { id: 'wp_office', name: '羊羊职场日记', previewEmoji: '💼🏙️', pieceIcons: ['💼', '💻', '☕', '📱', '🏙️', '📊', '📝', '🏆', '🐑'], pageBg: '#38BDF8', boardFrameBg: '#E0F2FE', boardStageBg: '#BAE6FD', isDefault: false },
  { id: 'wp_sakura', name: '樱花甜心梦', previewEmoji: '🌸🎀', pieceIcons: ['🌸', '🎀', '🍓', '🧁', '💌', '🩷', '🐰', '🍡', '✨'], pageBg: '#F472B6', boardFrameBg: '#FCE7F3', boardStageBg: '#FBCFE8', isDefault: false },
  { id: 'wp_starry', name: '星空奇遇夜', previewEmoji: '🌙✨', pieceIcons: ['🌙', '⭐', '🪐', '🚀', '✨', '🌌', '🔮', '🌠', '🐑'], pageBg: '#6366F1', boardFrameBg: '#E0E7FF', boardStageBg: '#C7D2FE', isDefault: false },
  { id: 'wp_beach', name: '海岛假日风', previewEmoji: '🏖️🌊', pieceIcons: ['🏖️', '🌊', '🥥', '🌴', '🦀', '🐚', '🕶️', '🍹', '☀️'], pageBg: '#06B6D4', boardFrameBg: '#CFFAFE', boardStageBg: '#A5F3FC', isDefault: false },
  { id: 'wp_autumn', name: '枫叶暖秋院', previewEmoji: '🍁🍂', pieceIcons: ['🍁', '🍂', '🎃', '🌰', '🧣', '☕', '🥧', '🐿️', '🏡'], pageBg: '#EA580C', boardFrameBg: '#FFEDD5', boardStageBg: '#FED7AA', isDefault: false },
  { id: 'wp_palace', name: '周宝皇家城堡', previewEmoji: '👑🏰', pieceIcons: ['👑', '🏰', '💎', '🌹', '🦢', '🪄', '💍', '🎠', '🌟'], pageBg: '#A855F7', boardFrameBg: '#F3E8FF', boardStageBg: '#E9D5FF', isDefault: false }
]

const brickMap = new Map(ALL_BRICK_CATALOG.map(b => [b.id, b]))

function getBrickById(id) {
  return brickMap.get(id) || ALL_BRICK_CATALOG[0]
}

function getWallpaperById(id) {
  return WALLPAPER_CATALOG.find(w => w.id === id) || WALLPAPER_CATALOG[0]
}

function getDefaultActiveSlotIds() {
  return CUTE_BRICKS.slice(0, 24).map(b => b.id)
}

function getSavedThemeId() {
  try {
    return wx.getStorageSync(THEME_KEY) || 'fruit'
  } catch (e) {
    return 'fruit'
  }
}

function saveThemeId(id) {
  try { wx.setStorageSync(THEME_KEY, id) } catch (e) {}
}

function loadCollectionState() {
  const defaultUnlocked = ALL_BRICK_CATALOG.filter(b => b.isDefault).map(b => b.id)
  try {
    const raw = wx.getStorageSync(STORAGE_KEY)
    if (raw) {
      const obj = typeof raw === 'string' ? JSON.parse(raw) : raw
      const unlocked = Array.isArray(obj.unlockedBrickIds) ? obj.unlockedBrickIds.slice() : []
      for (const id of defaultUnlocked) {
        if (unlocked.indexOf(id) < 0) unlocked.push(id)
      }
      const slots = Array.isArray(obj.activeSlots) && obj.activeSlots.length >= 24
        ? obj.activeSlots.slice(0, 24)
        : getDefaultActiveSlotIds()
      const wps = Array.isArray(obj.unlockedWallpaperIds) ? obj.unlockedWallpaperIds.slice() : ['wp_grass']
      if (wps.indexOf('wp_grass') < 0) wps.push('wp_grass')
      return {
        maxRecordFloor: Number(obj.maxRecordFloor || 0),
        unlockedBrickIds: unlocked,
        activeSlots: slots,
        useCustomInTower: obj.useCustomInTower !== false,
        wallpaperFragments: Number(obj.wallpaperFragments || 0),
        wallpaperPieces: Array.isArray(obj.wallpaperPieces) ? obj.wallpaperPieces.slice() : [],
        unlockedWallpaperIds: wps,
        activeWallpaperId: obj.activeWallpaperId || 'wp_grass'
      }
    }
  } catch (e) {}
  return {
    maxRecordFloor: 0,
    unlockedBrickIds: defaultUnlocked,
    activeSlots: getDefaultActiveSlotIds(),
    useCustomInTower: true,
    wallpaperFragments: 0,
    wallpaperPieces: [],
    unlockedWallpaperIds: ['wp_grass'],
    activeWallpaperId: 'wp_grass'
  }
}

function saveCollectionState(state) {
  try { wx.setStorageSync(STORAGE_KEY, JSON.stringify(state)) } catch (e) {}
}

function getActiveBoardBricks(state) {
  const st = state || loadCollectionState()
  const ids = st.useCustomInTower ? st.activeSlots : getDefaultActiveSlotIds()
  const list = []
  const used = new Set()
  for (const id of ids) {
    const b = getBrickById(id)
    list.push(b)
    used.add(b.id)
  }
  const firstId = ids[0] || 'c01'
  const prefix = firstId.charAt(0)
  for (let i = 0; i < ALL_BRICK_CATALOG.length && list.length < 35; i++) {
    const cand = ALL_BRICK_CATALOG[i]
    if (cand.id.startsWith(prefix) && !used.has(cand.id)) {
      list.push(cand)
      used.add(cand.id)
    }
  }
  for (let i = 0; i < ALL_BRICK_CATALOG.length && list.length < 35; i++) {
    const cand = ALL_BRICK_CATALOG[i]
    if (!used.has(cand.id)) {
      list.push(cand)
      used.add(cand.id)
    }
  }
  return list
}

function applyPresetThemeToSlots(themeId) {
  const state = loadCollectionState()
  let preset = getDefaultActiveSlotIds()
  if (themeId === 'creambear') {
    preset = BEAR_BRICKS.slice(0, 24).map(b => b.id)
  } else if (themeId === 'jellycat') {
    preset = [...JELLYCAT_BRICKS.map(b => b.id), 'c19', 'c20', 'c21', 'c28', 'c29', 'c32']
  } else if (themeId === 'starkid') {
    preset = [...STARKID_BRICKS.map(b => b.id), 'j01', 'j02', 'j05', 'j06', 'c01', 'c02', 'c03', 'c08', 'c14']
  } else if (themeId === 'animal') {
    preset = [...CUTE_BRICKS.slice(0, 18).map(b => b.id), 'k01', 'k02', 'k06', 'k12', 'k13', 'k17']
  } else if (themeId === 'dessert') {
    preset = [...CUTE_BRICKS.slice(18, 36).map(b => b.id), 'j01', 'j02', 'j03', 'j05', 'j08', 'j09']
  } else if (themeId === 'classic') {
    preset = MAHJONG_BRICKS.slice(0, 24).map(b => b.id)
  } else if (themeId === 'qstyle') {
    preset = ['k01', 'k02', 'k06', 'k12', 'k13', 'k21', 'j01', 'j02', 'j05', 'j06', 'j10', 'j14', 's01', 's04', 's07', 's08', 'c01', 'c02', 'c03', 'c05', 'c19', 'c20', 'c28', 'c32']
  }
  state.activeSlots = preset
  state.useCustomInTower = true
  saveCollectionState(state)
  saveThemeId(themeId)
  return state
}

function replaceBrickSlot(slotIndex, newBrickId) {
  const state = loadCollectionState()
  if (slotIndex >= 0 && slotIndex < state.activeSlots.length) {
    state.activeSlots[slotIndex] = newBrickId
    saveCollectionState(state)
  }
  return state
}

function resetBrickSlotsToDefault() {
  const state = loadCollectionState()
  state.activeSlots = getDefaultActiveSlotIds()
  saveCollectionState(state)
  saveThemeId('fruit')
  return state
}

function countWallpaperLitPieces(state, wpId) {
  if (state.unlockedWallpaperIds.indexOf(wpId) >= 0) return 9
  let cnt = 0
  for (let i = 0; i < 9; i++) {
    if (state.wallpaperPieces.indexOf(`${wpId}_${i}`) >= 0) cnt++
  }
  return cnt
}

function isWallpaperPieceLit(state, wpId, idx) {
  if (state.unlockedWallpaperIds.indexOf(wpId) >= 0) return true
  return state.wallpaperPieces.indexOf(`${wpId}_${idx}`) >= 0
}

function lightUpWallpaperPiece(wpId, slotIdx) {
  const state = loadCollectionState()
  if (state.unlockedWallpaperIds.indexOf(wpId) >= 0) return state
  const key = `${wpId}_${slotIdx}`
  if (state.wallpaperPieces.indexOf(key) >= 0 || state.wallpaperFragments <= 0) return state
  state.wallpaperFragments -= 1
  state.wallpaperPieces.push(key)
  if (countWallpaperLitPieces(state, wpId) >= 9) {
    state.unlockedWallpaperIds.push(wpId)
    state.activeWallpaperId = wpId
  }
  saveCollectionState(state)
  return state
}

function selectActiveWallpaper(wpId) {
  const state = loadCollectionState()
  if (state.unlockedWallpaperIds.indexOf(wpId) >= 0) {
    state.activeWallpaperId = wpId
    saveCollectionState(state)
  }
  return state
}

function claimNewRecordReward(currentFloor) {
  const state = loadCollectionState()
  if (currentFloor <= state.maxRecordFloor) {
    return {
      isNewRecord: false,
      newRecordFloor: state.maxRecordFloor,
      unlockedBrick: null,
      gainedFragments: 0,
      totalFragments: state.wallpaperFragments
    }
  }
  state.maxRecordFloor = currentFloor
  state.wallpaperFragments += 1

  // 优先挑选还未装备在棋盘中的高清可爱砖块作为本次破纪录解锁奖励皮肤
  const activeSet = new Set(state.activeSlots || [])
  const pool = ALL_BRICK_CATALOG.filter(b => !activeSet.has(b.id))
  const pickPool = pool.length > 0 ? pool : ALL_BRICK_CATALOG
  const unlockedBrick = pickPool[(currentFloor - 1) % pickPool.length] || ALL_BRICK_CATALOG[0]
  if (state.unlockedBrickIds && state.unlockedBrickIds.indexOf(unlockedBrick.id) < 0) {
    state.unlockedBrickIds.push(unlockedBrick.id)
  }

  saveCollectionState(state)
  return {
    isNewRecord: true,
    newRecordFloor: currentFloor,
    unlockedBrick,
    gainedFragments: 1,
    totalFragments: state.wallpaperFragments
  }
}

module.exports = {
  ALL_BRICK_CATALOG,
  BRICK_THEMES,
  WALLPAPER_CATALOG,
  getBrickImagePath,
  getBrickById,
  getWallpaperById,
  getSavedThemeId,
  saveThemeId,
  loadCollectionState,
  saveCollectionState,
  getActiveBoardBricks,
  applyPresetThemeToSlots,
  replaceBrickSlot,
  resetBrickSlotsToDefault,
  countWallpaperLitPieces,
  isWallpaperPieceLit,
  lightUpWallpaperPiece,
  selectActiveWallpaper,
  claimNewRecordReward
}
