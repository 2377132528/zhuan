/**
 * 34 省房产证递升激励系统 & 首页 3D 金字塔楼盘数据（1:1 移植）
 */

const BASE_PROPERTIES = [
  { province: '黑龙江', city: '鹤岗市', district: '兴安区', community: '阳光暖居小区', layout: '温馨一居室', areaSqm: 38, valueWan: 3.8, tierName: '起步小窝', badgeIcon: '🏠' },
  { province: '甘肃', city: '玉门市', district: '新市区', community: '丝路花苑', layout: '向阳小两居', areaSqm: 52, valueWan: 6.8, tierName: '起步小窝', badgeIcon: '🏠' },
  { province: '辽宁', city: '阜新市', district: '海州区', community: '幸福里公寓', layout: '精装两室一厅', areaSqm: 68, valueWan: 13.5, tierName: '温馨安家', badgeIcon: '🏡' },
  { province: '云南', city: '个旧市', district: '金湖畔', community: '翠湖雅筑', layout: '湖景舒居三房', areaSqm: 86, valueWan: 28, tierName: '温馨安家', badgeIcon: '🏡' },
  { province: '山东', city: '威海乳山', district: '银滩度假区', community: '蔚蓝听海轩', layout: '一线海景三居室', areaSqm: 98, valueWan: 48, tierName: '度假美宅', badgeIcon: '🌊' },
  { province: '贵州', city: '贵阳市', district: '观山湖区', community: '林城悦府', layout: '南北通透大三居', areaSqm: 115, valueWan: 98, tierName: '舒适改善', badgeIcon: '🏢' },
  { province: '湖南', city: '长沙市', district: '岳麓区', community: '橘子洲江岸府', layout: '湘江观景四居室', areaSqm: 132, valueWan: 178, tierName: '舒适改善', badgeIcon: '🏢' },
  { province: '四川', city: '成都市', district: '锦江区', community: '太古里云栖公馆', layout: '空中花园大平层', areaSqm: 152, valueWan: 340, tierName: '都会华宅', badgeIcon: '🌆' },
  { province: '重庆', city: '重庆市', district: '渝中区', community: '来福士江湾天境', layout: '两江夜景大平层', areaSqm: 168, valueWan: 460, tierName: '都会华宅', badgeIcon: '🌆' },
  { province: '陕西', city: '西安市', district: '曲江新区', community: '大雁塔芙蓉御府', layout: '盛唐院落大平层', areaSqm: 185, valueWan: 580, tierName: '轻奢名邸', badgeIcon: '🏛️' },
  { province: '湖北', city: '武汉市', district: '武昌区', community: '东湖壹号院', layout: '一线湖景跃层', areaSqm: 205, valueWan: 760, tierName: '轻奢名邸', badgeIcon: '🏛️' },
  { province: '福建', city: '厦门市', district: '思明区', community: '鼓浪屿海悦山庄', layout: '全海景空中别墅', areaSqm: 228, valueWan: 1180, tierName: '滨海豪邸', badgeIcon: '🌴' },
  { province: '江苏', city: '南京市', district: '河西新城', community: '金陵紫宸府', layout: '全景落地窗大平层', areaSqm: 256, valueWan: 1580, tierName: '滨海豪邸', badgeIcon: '🌴' },
  { province: '浙江', city: '杭州市', district: '西湖区', community: '西子湖畔云庐', layout: '私家花园独栋', areaSqm: 290, valueWan: 2600, tierName: '顶豪庄园', badgeIcon: '💎' },
  { province: '广东', city: '广州市', district: '天河珠江新城', community: '汇悦台江景公馆', layout: '270度江景大平层', areaSqm: 335, valueWan: 4200, tierName: '顶豪庄园', badgeIcon: '💎' },
  { province: '广东', city: '深圳市', district: '南山深圳湾', community: '深圳湾一号顶复', layout: '云端停机坪复式', areaSqm: 410, valueWan: 8800, tierName: '超级顶豪', badgeIcon: '👑' },
  { province: '北京', city: '北京市', district: '朝阳区', community: '长安街琉璃四合院', layout: '传世三进四合院', areaSqm: 520, valueWan: 16800, tierName: '超级顶豪', badgeIcon: '👑' },
  { province: '上海', city: '上海市', district: '浦东陆家嘴', community: '汤臣一品江景顶层', layout: '黄浦江全景天际豪宅', areaSqm: 680, valueWan: 28800, tierName: '传奇地标', badgeIcon: '🏆' },
  { province: '香港', city: '香港特别行政区', district: '太平山顶', community: '山顶道云海庄园', layout: '维港无敌海景庄园', areaSqm: 860, valueWan: 52000, tierName: '传奇地标', badgeIcon: '🏆' }
]

const PROVINCE_34 = [
  '山东', '山西', '河南', '河北', '陕西', '北京',
  '天津', '内蒙古', '辽宁', '吉林', '黑龙江', '上海',
  '江苏', '浙江', '安徽', '福建', '江西', '湖北',
  '湖南', '广东', '广西', '海南', '重庆', '四川',
  '贵州', '云南', '西藏', '甘肃', '青海', '宁夏',
  '新疆', '台湾', '香港', '澳门'
]

function formatAssetValue(valueWan) {
  if (valueWan >= 10000) return `${(valueWan / 10000).toFixed(2)} 亿元`
  if (valueWan >= 100) return `${Math.round(valueWan)} 万元`
  return `${valueWan.toFixed(1)} 万元`
}

function getPropertyDeedForLevel(level) {
  const lv = Math.max(1, level)
  const year = new Date().getFullYear()
  const certNo = `周宝不动产权第 ${year}${String(lv).padStart(5, '0')} 号`

  if (lv <= BASE_PROPERTIES.length) {
    const b = BASE_PROPERTIES[lv - 1]
    return {
      level: lv,
      certNo,
      province: b.province,
      city: b.city,
      district: b.district,
      community: b.community,
      fullAddress: `${b.province}·${b.city}${b.district}·${b.community}`,
      layout: b.layout,
      areaSqm: b.areaSqm,
      valueWan: b.valueWan,
      valueText: formatAssetValue(b.valueWan),
      tierName: b.tierName,
      badgeIcon: b.badgeIcon
    }
  }

  const extra = lv - BASE_PROPERTIES.length
  const megaNames = ['上海陆家嘴云顶岛', '北京故宫东传世宫邸', '深圳湾星海私人岛', '香港浅水湾翡翠庄园', '三亚亚龙湾珍珠行宫']
  const name = megaNames[(extra - 1) % megaNames.length]
  const areaSqm = 880 + extra * 120
  const valueWan = 55000 + extra * 12000
  return {
    level: lv,
    certNo,
    province: '传奇',
    city: name,
    district: `第${lv}层星际尊邸`,
    community: '周宝环球置业集团',
    fullAddress: `${name}·第${lv}层传奇庄园`,
    layout: `传世空中城堡（${areaSqm}㎡）`,
    areaSqm,
    valueWan,
    valueText: formatAssetValue(valueWan),
    tierName: '无限传世',
    badgeIcon: '🌟'
  }
}

module.exports = {
  PROVINCE_34,
  formatAssetValue,
  getPropertyDeedForLevel
}
