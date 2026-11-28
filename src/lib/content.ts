/**
 * 真实业务内容（来源：Nengfang Copper Flexible Connection Solutions_V1.0.pdf）
 * 注意：导电率统一为 ≥52 MS/m（≈90% IACS）——原 brochure 第3页的 97.2% 为笔误。
 */

export const SITE = {
  name: "Xi'an Nengfang Electromechanical Equipment Co., Ltd.",
  shortName: "XI'AN NENGFANG",
  shortNameZh: "西安能方机电设备有限公司",
  tagline: "Custom Copper Flexible Connections",
  email: "rayzhang@nengfang-copper.com",
  phone: "+86 132 7936 6683",
  phoneDisplay: "+86 132 7936 6683",
  whatsapp: "+86 132 7936 6683",
  address: "Qinling Industrial Park, Lintong District, Xi'an, China",
  addressZh: "中国西安临潼秦岭工业园",
  yearsInBusiness: 20,
};

export const NAV_LINKS = [
  { label: "Products", href: "#products" },
  { label: "Applications", href: "#cases" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Quality", href: "#quality" },
  { label: "Contact", href: "#contact" },
] as const;

/**
 * Hero 区产品实物图自动左滑轮播。
 * 图片位于 public/showcase/，由 Desktop\出海材料\产品照片 加工而来
 * （统一裁剪 4:5、去相机时间戳水印、webp 压缩）。
 */
export const SHOWCASE = [
  {
    src: "/showcase/p1-copper-clamp.webp",
    alt: "Stamped copper C-shaped flexible connector, silver-plated",
    label: "冲压铜连接件",
  },
  {
    src: "/showcase/p2-clamp-stack.webp",
    alt: "Stack of stamped copper shunt clamps for switchgear",
    label: "冲压分流器",
  },
  {
    src: "/showcase/p3-clamp-closeup.webp",
    alt: "Close-up of diffusion-welded copper foil shunts",
    label: "扩散焊分流器",
  },
  {
    src: "/showcase/p4-busbar-samples.webp",
    alt: "Copper foil busbars and braided flexible links on grey studio background",
    label: "铜箔软母排 / 编织带",
  },
  {
    src: "/showcase/p5-long-busbar.webp",
    alt: "Long laminated copper busbar with drilled mounting holes",
    label: "定制硬母排",
  },
  {
    src: "/showcase/p6-braided-straps.webp",
    alt: "Braided copper flexible connections with plated terminals",
    label: "铜编织软连接",
  },
  {
    src: "/showcase/p7-clamp-pile.webp",
    alt: "Bulk production of stamped copper contact clamps",
    label: "批量生产件",
  },
] as const;

/** 合作客户（真实头部客户，作为信任背书；Logo 待 Ray 提供透明底文件替换） */
export const CLIENTS = [
  {
    name: "Taikai Group",
    note: "泰开集团",
    logo: "/clients/taikai-group.png",
    width: 480,
    height: 309,
  },
  {
    name: "Hunan Changgao",
    note: "长高集团",
    logo: "/clients/hunan-changgao.png",
    width: 480,
    height: 446,
  },
  {
    name: "Schneider Baoguang",
    note: "施耐德（陕西宝光）",
    logo: "/clients/schneider-baoguang.png",
    width: 480,
    height: 197,
  },
  {
    name: "China Zhenhua (Yuguang)",
    note: "中国振华（振华宇光）",
    logo: "/clients/china-zhenhua-yuguang.png",
    width: 480,
    height: 372,
  },
  {
    name: "Chengdu Xuguang",
    note: "成都旭光",
    logo: "/clients/chengdu-xuguang.png",
    width: 480,
    height: 352,
  },
] as const;

/** 核心硬参数带 */
export const STATS = [
  { value: "20+", label: "Years in business", sub: "年专业积淀" },
  { value: "≤2μΩ", label: "Circuit resistance", sub: "回路电阻" },
  { value: "0.03mm", label: "Copper foil thickness", sub: "铜箔厚度" },
  { value: "≥52 MS/m", label: "Conductivity (≈90% IACS)", sub: "导电率" },
  { value: ">8μm", label: "Silver plating", sub: "镀银厚度" },
] as const;

/** 5 类真实产品 */
export const PRODUCTS = [
  {
    slug: "copper-foil-busbar",
    name: "Copper Foil Flexible Busbar",
    nameZh: "铜箔软母排",
    desc: "Laminated copper foil busbars for high-current, vibration-prone connections with ultra-low resistance.",
    features: ["Ultra-low resistance", "Flexible laminated foil", "Custom shapes"],
  },
  {
    slug: "diffusion-welded-shunt",
    name: "Diffusion-Welded Copper Foil Shunt",
    nameZh: "扩散焊铜箔分流器",
    desc: "Engineered for VCB and GIS switchgear, diffusion-welded for a homogeneous, pore-free joint.",
    features: ["VCB & GIS ready", "Diffusion welded", "Pore-free joint"],
  },
  {
    slug: "braided-connection",
    name: "Copper Braided Flexible Connection",
    nameZh: "铜编织软连接",
    desc: "Braided copper links that absorb thermal expansion and vibration in transformers and busways.",
    features: ["Vibration absorb", "Thermal expansion", "Transformer-grade"],
  },
  {
    slug: "rigid-busbar",
    name: "Custom Rigid Busbar",
    nameZh: "定制硬母排",
    desc: "Precision-machined rigid busbars cut, bent and drilled to your exact electrical layout.",
    features: ["Precision machined", "Bent & drilled", "Made to drawing"],
  },
  {
    slug: "machined-contacts",
    name: "Precision Machined Electrical Contacts",
    nameZh: "精密机加工电触头",
    desc: "Tight-tolerance contacts and contact assemblies for switchgear and interruption devices.",
    features: ["Tight tolerance", "Contact assemblies", "Switchgear-grade"],
  },
] as const;

/** 产品应用案例（基于 Ray 提供的真实工厂照片重写；非具体客户项目宣称）
 *  - 图片放 /public/cases/，使用 next/image 自动选择 WebP/JPG。
 *  - 案例图片展示与客户授权无关；promotional 文字均在 spec/desc，避免挂名。 */
export const CASES = [
  {
    title: "Custom Stamped Copper Connectors",
    titleZh: "定制冲压铜连接件",
    image: "/cases/stamped-copper-connector.webp",
    spec: "Stamped & machined · Tin/silver plated",
    desc: "Batch-produced C-shaped copper clamps and contact bodies, drilled and plated to your drawing. Tight-tolerance stamping for switchgear and busbar assemblies.",
  },
  {
    title: "Custom Flexible Copper Strap",
    titleZh: "定制柔性铜连接带",
    image: "/cases/flexible-copper-strap.webp",
    spec: "Annealed copper · Precision bent",
    desc: "S-shaped flexible copper strap with plated terminals, bent and formed to absorb thermal expansion in busway and transformer connections.",
  },
  {
    title: "Silver-Plated Copper Foil Flexible Busbar",
    titleZh: "镀银端头铜箔软母排",
    image: "/cases/silver-plated-copper-foil-busbar.webp",
    spec: ">8μm Ag plating · Laminated Cu foil",
    desc: "Laminated copper foil busbar with silver-plated connection ends (>8μm), drilled and cut for clean, low-resistance contact surfaces in GIS and VCB assemblies.",
  },
] as const;

/** 工程能力（带硬数字） */
export const CAPABILITIES = [
  {
    title: "Ultra-low resistance",
    titleZh: "超低电阻",
    value: "≤2μΩ",
    desc: "Loop resistance kept at or below 2 micro-ohms for efficient, low-loss conduction.",
  },
  {
    title: "Micro-precision foil",
    titleZh: "微精密铜箔",
    value: "0.03mm",
    desc: "Copper foil as thin as 0.03mm, laminated for flexible, high-current links.",
  },
  {
    title: "Premium silver plating",
    titleZh: "优质镀银",
    value: ">8μm",
    desc: "Silver plating over 8 microns for superior surface conductivity and corrosion resistance.",
  },
  {
    title: "High conductivity",
    titleZh: "高导电",
    value: "≥52 MS/m",
    desc: "Conductivity of at least 52 MS/m (≈90% IACS) across our copper stock.",
  },
] as const;

/** 制造实力 */
export const MANUFACTURING = [
  { title: "Diffusion welding", titleZh: "扩散焊设备" },
  { title: "CNC wire cutting", titleZh: "CNC 线切割" },
  { title: "Precision press", titleZh: "精密压机" },
  { title: "In-house surface treatment", titleZh: "自建表面处理线" },
] as const;

/** 质量控制 */
export const QUALITY = {
  standard: "ISO 9001:2015",
  inspection: "100% full inspection",
  checks: [
    "Conductivity & resistance",
    "Dimensional accuracy",
    "Plating thickness",
    "Tensile & fatigue",
  ],
} as const;

/** 为什么选能方 */
export const WHY = [
  {
    title: "Factory-direct pricing",
    titleZh: "工厂直供价格",
    desc: "No middlemen — competitive pricing straight from our Xi'an plant.",
  },
  {
    title: "Low MOQ & rapid prototyping",
    titleZh: "低 MOQ 快速打样",
    desc: "Small-batch sampling supported, so you can validate before scaling.",
  },
  {
    title: "Fast global delivery",
    titleZh: "全球快速交付",
    desc: "Reliable export logistics to electrical-infrastructure customers worldwide.",
  },
] as const;
