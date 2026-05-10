export const robots = [
  {
    company: 'Tesla',
    robot: 'Optimus',
    country: '美国',
    category: '通用双足自主机器人',
    summary:
      'Optimus 面向不安全、重复或枯燥任务，重点建设平衡、导航、感知和真实世界交互能力。',
    stats: [
      { label: '定位', value: '通用人形' },
      { label: '任务', value: '重复/危险' },
      { label: '能力栈', value: '感知+规划' },
    ],
    imageUrl:
      'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto%2Cq_auto/Tesla-Bot-AI.jpg',
    imagePosition: 'center top',
    sourceUrl: 'https://www.tesla.com/AI',
    accent: '#e84d5b',
  },
  {
    company: 'Boston Dynamics',
    robot: 'Atlas',
    country: '美国',
    category: '工业级人形机器人',
    summary:
      'Atlas 面向企业工业场景，强调动态移动、物料搬运、自主导航和连续运行能力。',
    stats: [
      { label: '续航', value: '4 小时' },
      { label: '持续负载', value: '30 kg' },
      { label: '自由度', value: '56 DoF' },
    ],
    imageUrl:
      'https://bostondynamics.com/wp-content/uploads/2025/12/atlas-battery-walk-real-collage-768x1245-1.png',
    sourceUrl: 'https://bostondynamics.com/products/atlas/',
    accent: '#59b8ff',
  },
  {
    company: 'Unitree',
    robot: 'G1',
    country: '中国',
    category: 'AI 化身人形智能体',
    summary:
      'Unitree G1 是面向科研、开发和具身智能探索的人形平台，支持持续 OTA 和可选灵巧手配置。',
    stats: [
      { label: '身高', value: '1320 mm' },
      { label: '重量', value: '约 35 kg' },
      { label: '自由度', value: '23-43' },
    ],
    imageUrl:
      'https://www.unitree.com/images/52688de58de044358e4792a5b7c1593d_2740x1720.jpg',
    sourceUrl: 'https://www.unitree.com/cn/g1/',
    accent: '#3ddc97',
  },
  {
    company: 'Agility Robotics',
    robot: 'Digit',
    country: '美国',
    category: '仓储与工厂自动化人形机器人',
    summary:
      'Digit 已进入生产部署场景，配合 Arc 云平台服务仓储、工厂和供应链自动化。',
    stats: [
      { label: '场景', value: '仓储/工厂' },
      { label: '平台', value: 'Arc 云端' },
      { label: '状态', value: '生产部署' },
    ],
    imageUrl:
      'https://cdn.prod.website-files.com/68d6ca150ffa11fdc25d7575/698c88da0a3bf08e257409ea_digit-profile.jpg',
    sourceUrl: 'https://www.agilityrobotics.com/',
    accent: '#ffb84d',
  },
  {
    company: 'Apptronik',
    robot: 'Apollo',
    country: '美国',
    category: '通用商业人形机器人',
    summary:
      'Apollo 面向仓储、制造和物流等近端场景，强调友好交互、量产设计、高负载和安全性。',
    stats: [
      { label: '身高', value: "5'8\"" },
      { label: '续航', value: '4 小时' },
      { label: '负载', value: '55 lb' },
    ],
    imageUrl:
      'https://cdn.prod.website-files.com/646de3abb3e62d339f089e28/64e49f4de3eef177a948c864_2%20trans%20edit%20standing.png',
    imagePosition: 'center top',
    sourceUrl: 'https://apptronik.com/apollo',
    accent: '#c38bff',
  },
  {
    company: 'UBTECH',
    robot: 'Walker S2',
    country: '中国',
    category: '工业人形机器人',
    summary:
      'Walker S2 主打自主换电和 24/7 连续作业，面向工业产线、搬运和协同操作。',
    stats: [
      { label: '换电', value: '约 3 分钟' },
      { label: '负载', value: '15 kg' },
      { label: '能力', value: '24/7 作业' },
    ],
    imageUrl:
      'https://owebsite-cdn.ubtrobot.com/resources/image/2025/07/17/698770322690117.jpg',
    sourceUrl: 'https://www.ubtrobot.com/en/humanoid/products/walker-s2',
    accent: '#63d4ff',
  },
  {
    company: 'Figure AI',
    robot: 'Figure 03',
    country: '美国',
    category: '家庭与通用场景人形机器人',
    summary:
      'Figure 03 面向家庭任务和日常环境，结合 Helix AI 来理解指令并自主完成洗衣、清洁等任务。',
    stats: [
      { label: '身高', value: "5'8\"" },
      { label: '负载', value: '20 kg' },
      { label: '续航', value: '5 小时' },
    ],
    imageUrl:
      'https://images.ctfassets.net/qx5k8y1u9drj/6rREWE2DjWe7W3AFbZYSyH/21889f6a8f17464410b45c9ae12b718a/human-form-module-figure-3-image-v3.png?fm=webp&w=1920&q=70',
    imagePosition: 'center top',
    sourceUrl: 'https://www.figure.ai/figure',
    accent: '#f2f2f2',
  },
  {
    company: 'NEURA Robotics',
    robot: '4NE1',
    country: '德国',
    category: '认知型人形机器人',
    summary:
      '4NE1 面向工业和日常协作，强调 360° 感知、传感皮肤、多模态 AI 和可换前臂。',
    stats: [
      { label: '身高', value: '180 cm' },
      { label: '重量', value: '80 kg' },
      { label: '速度', value: '5 km/h' },
    ],
    imageUrl:
      'https://neura-robotics.com/wp-content/uploads/2025/07/4NE1_Gen3_NEURA_Robotics_Header_Image-Mirrored-1024x576.png',
    sourceUrl: 'https://neura-robotics.com/products/4ne1/',
    accent: '#6ee7d8',
  },
];
