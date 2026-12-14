"use strict";
const common_vendor = require("../common/vendor.js");
class PropertyDeed extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          level: { type: Number, optional: false },
          certNo: { type: String, optional: false },
          province: { type: String, optional: false },
          city: { type: String, optional: false },
          district: { type: String, optional: false },
          community: { type: String, optional: false },
          fullAddress: { type: String, optional: false },
          layout: { type: String, optional: false },
          areaSqm: { type: Number, optional: false },
          valueWan: { type: Number, optional: false },
          valueText: { type: String, optional: false },
          tierName: { type: String, optional: false },
          badgeIcon: { type: String, optional: false }
        };
      },
      name: "PropertyDeed"
    };
  }
  constructor(options, metadata = PropertyDeed.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.level = this.__props__.level;
    this.certNo = this.__props__.certNo;
    this.province = this.__props__.province;
    this.city = this.__props__.city;
    this.district = this.__props__.district;
    this.community = this.__props__.community;
    this.fullAddress = this.__props__.fullAddress;
    this.layout = this.__props__.layout;
    this.areaSqm = this.__props__.areaSqm;
    this.valueWan = this.__props__.valueWan;
    this.valueText = this.__props__.valueText;
    this.tierName = this.__props__.tierName;
    this.badgeIcon = this.__props__.badgeIcon;
    delete this.__props__;
  }
}
class BaseProperty extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          province: { type: String, optional: false },
          city: { type: String, optional: false },
          district: { type: String, optional: false },
          community: { type: String, optional: false },
          layout: { type: String, optional: false },
          areaSqm: { type: Number, optional: false },
          valueWan: { type: Number, optional: false },
          tierName: { type: String, optional: false },
          badgeIcon: { type: String, optional: false }
        };
      },
      name: "BaseProperty"
    };
  }
  constructor(options, metadata = BaseProperty.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.province = this.__props__.province;
    this.city = this.__props__.city;
    this.district = this.__props__.district;
    this.community = this.__props__.community;
    this.layout = this.__props__.layout;
    this.areaSqm = this.__props__.areaSqm;
    this.valueWan = this.__props__.valueWan;
    this.tierName = this.__props__.tierName;
    this.badgeIcon = this.__props__.badgeIcon;
    delete this.__props__;
  }
}
const BASE_PROPERTIES = [
  new BaseProperty({
    province: "黑龙江",
    city: "鹤岗市",
    district: "兴安区",
    community: "阳光暖居小区",
    layout: "温馨一居室",
    areaSqm: 38,
    valueWan: 3.8,
    tierName: "起步小窝",
    badgeIcon: "🏠"
  }),
  new BaseProperty({
    province: "甘肃",
    city: "玉门市",
    district: "新市区",
    community: "丝路花苑",
    layout: "向阳小两居",
    areaSqm: 52,
    valueWan: 6.8,
    tierName: "起步小窝",
    badgeIcon: "🏠"
  }),
  new BaseProperty({
    province: "辽宁",
    city: "阜新市",
    district: "海州区",
    community: "幸福里公寓",
    layout: "精装两室一厅",
    areaSqm: 68,
    valueWan: 13.5,
    tierName: "温馨安家",
    badgeIcon: "🏡"
  }),
  new BaseProperty({
    province: "云南",
    city: "个旧市",
    district: "金湖畔",
    community: "翠湖雅筑",
    layout: "湖景舒居三房",
    areaSqm: 86,
    valueWan: 28,
    tierName: "温馨安家",
    badgeIcon: "🏡"
  }),
  new BaseProperty({
    province: "山东",
    city: "威海乳山",
    district: "银滩度假区",
    community: "蔚蓝听海轩",
    layout: "一线海景三居室",
    areaSqm: 98,
    valueWan: 48,
    tierName: "度假美宅",
    badgeIcon: "🌊"
  }),
  new BaseProperty({
    province: "贵州",
    city: "贵阳市",
    district: "观山湖区",
    community: "林城悦府",
    layout: "南北通透大三居",
    areaSqm: 115,
    valueWan: 98,
    tierName: "舒适改善",
    badgeIcon: "🏢"
  }),
  new BaseProperty({
    province: "湖南",
    city: "长沙市",
    district: "岳麓区",
    community: "橘子洲江岸府",
    layout: "湘江观景四居室",
    areaSqm: 132,
    valueWan: 178,
    tierName: "舒适改善",
    badgeIcon: "🏢"
  }),
  new BaseProperty({
    province: "四川",
    city: "成都市",
    district: "锦江区",
    community: "太古里云栖公馆",
    layout: "空中花园大平层",
    areaSqm: 152,
    valueWan: 340,
    tierName: "新一线名邸",
    badgeIcon: "🌆"
  }),
  new BaseProperty({
    province: "重庆",
    city: "重庆市",
    district: "渝中区",
    community: "来福士云端官邸",
    layout: "270°两江全景平层",
    areaSqm: 176,
    valueWan: 520,
    tierName: "新一线名邸",
    badgeIcon: "🌆"
  }),
  new BaseProperty({
    province: "江苏",
    city: "苏州市",
    district: "工业园区",
    community: "金鸡湖壹号院",
    layout: "现代姑苏园林叠墅",
    areaSqm: 205,
    valueWan: 860,
    tierName: "品质豪宅",
    badgeIcon: "🏯"
  }),
  new BaseProperty({
    province: "浙江",
    city: "杭州市",
    district: "西湖区",
    community: "西子湖畔桃源居",
    layout: "湖景独栋私家院落",
    areaSqm: 242,
    valueWan: 1680,
    tierName: "品质豪宅",
    badgeIcon: "🏯"
  }),
  new BaseProperty({
    province: "广东",
    city: "广州市",
    district: "天河珠江新城",
    community: "汇悦台天际府",
    layout: "俯瞰小蛮腰全景豪宅",
    areaSqm: 298,
    valueWan: 3200,
    tierName: "一线顶豪",
    badgeIcon: "🏙️"
  }),
  new BaseProperty({
    province: "广东",
    city: "深圳市",
    district: "南山后海",
    community: "深圳湾壹号",
    layout: "云端总裁复式大平层",
    areaSqm: 368,
    valueWan: 6200,
    tierName: "一线顶豪",
    badgeIcon: "🏙️"
  }),
  new BaseProperty({
    province: "上海",
    city: "上海市",
    district: "浦东陆家嘴",
    community: "汤臣一品",
    layout: "黄浦江一线江景顶豪",
    areaSqm: 434,
    valueWan: 12800,
    tierName: "传世顶豪",
    badgeIcon: "💎"
  }),
  new BaseProperty({
    province: "北京",
    city: "北京市",
    district: "西城什刹海",
    community: "紫禁传世四合院",
    layout: "三进私家园林府邸",
    areaSqm: 580,
    valueWan: 26e3,
    tierName: "传世顶豪",
    badgeIcon: "👑"
  }),
  new BaseProperty({
    province: "香港",
    city: "中国香港",
    district: "太平山顶",
    community: "白加道半山庄园",
    layout: "维港无敌海景独栋城堡",
    areaSqm: 760,
    valueWan: 48e3,
    tierName: "巅峰楼王",
    badgeIcon: "🏰"
  })
];
const INFINITE_LANDMARKS = [
  new BaseProperty({
    province: "上海",
    city: "上海市",
    district: "外滩黄金湾",
    community: "陆家嘴云顶天宫",
    layout: "整层星空空中庄园",
    areaSqm: 920,
    valueWan: 68e3,
    tierName: "传世楼王",
    badgeIcon: "👑"
  }),
  new BaseProperty({
    province: "北京",
    city: "北京市",
    district: "长安街核心",
    community: "京华御景传世府",
    layout: "藏品级王府大院",
    areaSqm: 1080,
    valueWan: 88e3,
    tierName: "传世楼王",
    badgeIcon: "👑"
  }),
  new BaseProperty({
    province: "海南",
    city: "三亚市",
    district: "亚龙湾外海",
    community: "周宝专属私人海岛",
    layout: "360°环海私人庄园",
    areaSqm: 1280,
    valueWan: 118e3,
    tierName: "海岛之主",
    badgeIcon: "🏝️"
  }),
  new BaseProperty({
    province: "广东",
    city: "深圳市",
    district: "前海湾之巅",
    community: "湾区皇冠天际行宫",
    layout: "双层停机坪云端宫殿",
    areaSqm: 1500,
    valueWan: 15e4,
    tierName: "终极楼王",
    badgeIcon: "🏰"
  })
];
function formatAssetValue(valueWan) {
  if (valueWan <= 0) {
    return "¥0万";
  }
  if (valueWan >= 1e4) {
    const yi = Math.round(valueWan / 1e4 * 100) / 100;
    return `¥${yi}亿`;
  }
  const rounded = Math.round(valueWan * 10) / 10;
  return `¥${rounded}万`;
}
function padCertNo(lv) {
  if (lv < 10)
    return `000${lv}`;
  if (lv < 100)
    return `00${lv}`;
  if (lv < 1e3)
    return `0${lv}`;
  return `${lv}`;
}
function getPropertyDeedForLevel(level) {
  const safeLv = Math.max(1, level);
  if (safeLv <= BASE_PROPERTIES.length) {
    const base = BASE_PROPERTIES[safeLv - 1];
    return new PropertyDeed({
      level: safeLv,
      certNo: `周宝不动产权第 ${padCertNo(safeLv)} 号`,
      province: base.province,
      city: base.city,
      district: base.district,
      community: base.community,
      fullAddress: `${base.province} · ${base.city} · ${base.district} · ${base.community}`,
      layout: `${base.areaSqm}㎡ ${base.layout}`,
      areaSqm: base.areaSqm,
      valueWan: base.valueWan,
      valueText: formatAssetValue(base.valueWan),
      tierName: base.tierName,
      badgeIcon: base.badgeIcon
    });
  }
  const extraIdx = safeLv - BASE_PROPERTIES.length - 1;
  const cycle = Math.floor(extraIdx / INFINITE_LANDMARKS.length) + 1;
  const template = INFINITE_LANDMARKS[extraIdx % INFINITE_LANDMARKS.length];
  const area = template.areaSqm + cycle * 120;
  const valWan = Math.round(template.valueWan * (1 + cycle * 0.35));
  const communityName = `${template.community} · 尊享第${cycle}期`;
  return new PropertyDeed({
    level: safeLv,
    certNo: `周宝不动产权第 ${padCertNo(safeLv)} 号`,
    province: template.province,
    city: template.city,
    district: template.district,
    community: communityName,
    fullAddress: `${template.province} · ${template.city} · ${template.district} · ${communityName}`,
    layout: `${area}㎡ ${template.layout}`,
    areaSqm: area,
    valueWan: valWan,
    valueText: formatAssetValue(valWan),
    tierName: template.tierName,
    badgeIcon: template.badgeIcon
  });
}
function computeTotalAssetWan(clearedFloors) {
  let sum = 0;
  for (let lv = 1; lv <= clearedFloors; lv++) {
    sum += getPropertyDeedForLevel(lv).valueWan;
  }
  return sum;
}
exports.computeTotalAssetWan = computeTotalAssetWan;
exports.formatAssetValue = formatAssetValue;
exports.getPropertyDeedForLevel = getPropertyDeedForLevel;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/real-estate.js.map
