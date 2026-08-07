export const profile = {
  name: "江佳浩",
  englishName: "Jiahao Jiang",
  role: "具身智能算法研究",
  focus: "VLA · 世界模型 · 训练 Infra",
  university: "同济大学",
  degree: "电子信息硕士（推免）",
  graduation: "预计 2027.04 毕业",
  current: "上海人工智能实验室",
  currentRole: "Research Intern · 物理智能中心 A1 Group",
  location: "上海",
  email: "zaleni233@outlook.com",
  github: "https://github.com/zaleni",
  huggingFace: "https://huggingface.co/zaleni",
};

export const news = [
  {
    date: "2026.07",
    tag: "经历",
    title: "加入上海人工智能实验室物理智能中心 A1 Group",
    href: "https://github.com/zaleni",
  },
  {
    date: "2026.07",
    tag: "论文 / 开源",
    title: "WSA₁ 论文、代码与模型权重公开",
    href: "https://github.com/zaleni/WSA",
  },
  {
    date: "2026.07",
    tag: "论文",
    title: "InternVLA-A1.5 发布，作为论文共同作者",
    href: "https://arxiv.org/abs/2607.04988",
  },
  {
    date: "2026.06",
    tag: "竞赛",
    title: "CVPR GigaBrain Challenge · RoboTwin 赛道第 3 名",
    href: "https://huggingface.co/spaces/open-gigaai/CVPR-2026-RoboTwin-Track-LeaderBoard/blob/main/results.json",
  },
  {
    date: "2026",
    tag: "录用",
    title: "MiVLA 被 CVPR 2026 Findings 收录",
    href: "https://openaccess.thecvf.com/content/CVPR2026F/html/Yin_MiVLA_Towards_Generalizable_Vision-Language-Action_Model_with__Human-Robot_Mutual_Imitation_CVPRF_2026_paper.html",
  },
];

export const publications = [
  {
    id: "wsa1",
    title: "WSA₁: a 3D-Centric World-Spatial-Action Model for Generalizable Robot Control",
    authorsBefore: "",
    self: "Jiahao Jiang",
    authorsAfter: ", Jianing Zhang, Zhenhan Yin, Ruidong Chen, et al.",
    venue: "arXiv, 2026",
    role: "第一作者 · 技术负责人",
    summary: "统一未来 2D 视觉生成、未来 3D 世界建模与连续动作生成的通用具身基础模型。",
    contribution: "主导技术路线、MoT 架构、训练系统、实验评测与论文撰写。",
    result: "6,000+ 小时数据 · RoboTwin 93.1% · LIBERO 98.2% · 真机平均 +20%",
    image: "/papers/wsa.png",
    imageAlt: "WSA₁ 模型概览图",
    accent: "blue",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2607.03941" },
      { label: "Project", href: "https://zaleni.github.io/WSA1/" },
      { label: "Code", href: "https://github.com/zaleni/WSA" },
      { label: "Models", href: "https://huggingface.co/collections/zaleni/wsa1" },
    ],
  },
  {
    id: "mivla",
    title: "MiVLA: Towards Generalizable Vision-Language-Action Model with Human-Robot Mutual Imitation Pre-training",
    authorsBefore: "Zhenhan Yin, Xuanhan Wang, ",
    self: "Jiahao Jiang",
    authorsAfter: ", Kaiyuan Deng, Pengqi Chen, et al.",
    venue: "CVPR 2026 Findings",
    role: "第三作者 · 模型训练与实验",
    summary: "通过人机互模仿预训练联合人类视频与仿真数据，增强跨视角、外观和机器人形态泛化。",
    contribution: "负责模型训练、仿真与真机评测，以及 ARX、PiPer、LocoMan 平台部署。",
    result: "相较代表性方法：仿真平均 +25% · 真机平均 +14%",
    image: "/papers/mivla.png",
    imageAlt: "MiVLA 人机互模仿方法概览图",
    accent: "purple",
    links: [
      {
        label: "Paper",
        href: "https://openaccess.thecvf.com/content/CVPR2026F/html/Yin_MiVLA_Towards_Generalizable_Vision-Language-Action_Model_with__Human-Robot_Mutual_Imitation_CVPRF_2026_paper.html",
      },
      { label: "arXiv", href: "https://arxiv.org/abs/2512.15411" },
      { label: "Model", href: "https://huggingface.co/Jingkuan/MiVLA" },
    ],
  },
  {
    id: "internvla",
    title: "InternVLA-A1.5: Unifying Understanding, Latent Foresight, and Action for Compositional Generalization",
    authorsBefore: "Haoxiang Ma, Junhao Cai, Xiaoxu Xu, et al., ",
    self: "Jiahao Jiang",
    authorsAfter: ", et al.",
    venue: "arXiv, 2026",
    role: "共同作者 · 真机实验与 Demo",
    summary: "统一视觉语言理解、训练期潜在预见和连续动作生成，在保持实时控制的同时增强组合泛化。",
    contribution: "参与真机实验、模型验证、部署测试、任务迭代及实体 Demo 设计构建。",
    result: "RoboTwin 2.0：93.2 · LIBERO：98.9",
    image: "/papers/internvla.png",
    imageAlt: "InternVLA-A1.5 模型概览图",
    accent: "green",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2607.04988" },
      { label: "Project", href: "https://internrobotics.github.io/internvla-a15.github.io/" },
      { label: "Code", href: "https://github.com/InternRobotics/InternVLA-A-series" },
    ],
  },
  {
    id: "quantization",
    title: "针对低比特 Transformer 的无约束训练后量化",
    authorsBefore: "",
    self: "江佳浩",
    authorsAfter: "，尹鹏，王轩瀚，曾鹏鹏，宋井宽",
    venue: "《自动化学报》，录用，2025",
    role: "第一作者",
    summary: "以自适应激活分布建模和高效尺度偏移算法，缓解固定量化区间的裁剪与舍入误差。",
    contribution: "在视觉、语言与多模态 Transformer 上验证量化精度和推理效率。",
    result: "Low-bit PTQ · Transformer · Efficient Inference",
    image: null,
    imageAlt: "低比特 Transformer 量化研究",
    accent: "orange",
    monogram: "PTQ",
    links: [],
  },
  {
    id: "wheat",
    title: "Pseudo-Label Refinement for Robust Wheat Head Segmentation via Two-Stage Hybrid Training",
    authorsBefore: "",
    self: "Jiahao Jiang",
    authorsAfter: ", Zhangrui Yang, Xuanhan Wang, Jingkuan Song",
    venue: "ICCV 2025 CVPPA Workshop",
    role: "第一作者 · 竞赛队长",
    summary: "通过迭代 teacher–student 伪标签优化与两阶段混合训练，提升有限标注条件下的小麦穗分割鲁棒性。",
    contribution: "负责方案设计、训练与竞赛提交；Global Wheat 全语义分割赛第 2 名。",
    result: "Testing mIoU 0.7099 · Competition 2nd Place",
    image: "/papers/wheat.png",
    imageAlt: "小麦穗语义分割方法与结果图",
    accent: "yellow",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2512.11874" },
      { label: "Workshop", href: "https://cvppa2025.github.io/proceedings/" },
    ],
  },
];

export const experience = [
  {
    period: "2026.07 — 至今",
    organization: "上海人工智能实验室",
    role: "Research Intern · 物理智能中心 A1 Group",
    points: [
      "参与下一代 InternVLA-A2 模型架构、训练方法与实验迭代。",
      "研究 Muon 在 VLA / MoT 训练中的收敛、吞吐、显存和下游表现。",
      "构建具身预训练数据自动标注管线，并参与 InternVLA-A1.5 真机部署与 Demo。",
    ],
  },
  {
    period: "2025.03 — 2025.12",
    organization: "上海码极客人工智能科技有限公司",
    role: "算法工程师 · 具身智能方向",
    points: [
      "基于 ROS、HTTP 与多进程通信搭建双机械臂协作系统。",
      "构建 LLM / VLM / VLA 分层控制架构，将自然语言指令转化为可执行机器人技能。",
      "产出一项第一作者软件著作权与一项第一作者受理中专利。",
    ],
  },
];

export const capabilities = [
  {
    title: "具身基础模型",
    items: ["VLA / VLM / WAM", "Mixture-of-Transformers", "未来 2D / 3D 建模", "连续动作生成"],
  },
  {
    title: "训练系统",
    items: ["分布式训练", "多任务损失", "数据加载与归一化", "AdamW / Muon 消融"],
  },
  {
    title: "数据工程",
    items: ["多源具身数据", "VLM 自动标注", "Subtask 切分", "清洗质检与格式转换"],
  },
  {
    title: "机器人与评测",
    items: ["仿真 / 真机部署", "ROS 与双臂系统", "ARX / PiPer / LocoMan", "RoboTwin / LIBERO"],
  },
];

export const education = [
  {
    period: "2024.09 — 2027.04（预计）",
    school: "同济大学",
    detail: "电子与信息工程学院 · 电子信息硕士 · 推免",
    note: "导师：宋井宽教授",
  },
  {
    period: "2020.09 — 2024.06",
    school: "南京航空航天大学",
    detail: "自动化学院 · 自动化学士 · 卓越计划",
    note: "专业排名 11 / 204 · 前 6%",
  },
];

export const awards = [
  {
    year: "2026",
    title: "CVPR RoboChallenge Competition",
    result: "第 4 名 / 100+ 队伍 · 高校团队第一 · 队长",
    href: "https://robochallenge.ai/competition",
  },
  {
    year: "2026",
    title: "CVPR GigaBrain Challenge · RoboTwin Track",
    result: "第 3 名 · 队长",
    href: "https://huggingface.co/spaces/open-gigaai/CVPR-2026-RoboTwin-Track-LeaderBoard/blob/main/results.json",
  },
  {
    year: "2025",
    title: "Global Wheat Full Semantic Segmentation Competition",
    result: "第 2 名 · 队长 · ICCV/CVPPA 第一作者成果",
    href: "https://arxiv.org/abs/2512.11874",
  },
];
