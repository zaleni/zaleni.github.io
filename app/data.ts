export const profile = {
  name: "江佳浩",
  englishName: "Jiahao Jiang",
  role: "具身智能算法研究",
  focus: "VLA / WAM 基础模型 · 大模型 Infra",
  university: "同济大学",
  degree: "电子信息硕士",
  graduation: "预计 2027.03 毕业",
  current: "上海人工智能实验室",
  currentRole: "Research Intern · 物理智能中心",
  location: "上海",
  birthday: "2001 / 09 / 10",
  email: "zaleni233@outlook.com",
  github: "https://github.com/zaleni",
  huggingFace: "https://huggingface.co/zaleni",
};

export const news = [
  {
    date: "2026.07",
    tag: "经历",
    title: "加入上海人工智能实验室物理智能中心",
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
    title: "InternVLA-A1.5 发布",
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

export const researchOverview =
  "我的研究主要关注机器人如何理解空间与物理变化，并把已有经验迁移到新的任务、场景与机器人本体。围绕这一目标，我的工作涉及 VLA、WAM、Human–Robot Mutual Imitation、Latent Foresight 与高效模型部署，也包括早期在视觉学习和弱监督分割方向的探索。";

export const publications = [
  {
    id: "wsa1",
    title: "WSA₁: a 3D-Centric World-Spatial-Action Model for Generalizable Robot Control",
    authorsBefore: "",
    self: "Jiahao Jiang",
    authorsAfter: ", Jianing Zhang, Zhenhan Yin, Ruidong Chen, et al.",
    venue: "arXiv, 2026",
    description: [
      "现有机器人基础模型通常直接从二维图像和语言指令预测动作，却较少显式描述动作将如何改变三维世界。WSA₁ 关注机器人能否在行动前形成对未来空间状态的判断，并让世界变化与动作生成彼此约束。",
      "为此，WSA₁ 采用以三维为中心的 World–Spatial–Action 建模，在统一框架中连接未来二维视觉、未来三维世界状态与连续动作生成。它探索了一条利用大规模多源数据学习空间规律，并将这种理解迁移到不同任务和机器人本体的通用控制路径。",
      "实验中，WSA₁ 在 RoboTwin 2.0 与 LIBERO 上分别取得 93.1% 和 98.2% 的成功率，并在真实机器人控制任务中相较代表性方法平均提升 20%。团队以 WSA₁ 为核心方案参加 CVPR 2026 RoboChallenge，最终获得总榜第 4，并取得高校团队最高排名。",
    ],
    image: "/papers/wsa.png",
    imageAlt: "WSA₁ 模型概览图",
    accent: "blue",
    links: [
      { label: "论文", href: "https://arxiv.org/abs/2607.03941" },
      { label: "项目主页", href: "https://zaleni.github.io/WSA1/" },
      { label: "代码", href: "https://github.com/zaleni/WSA" },
      { label: "模型", href: "https://huggingface.co/collections/zaleni/wsa1" },
      { label: "RoboChallenge", href: "https://robochallenge.ai/competition/cvpr" },
    ],
  },
  {
    id: "mivla",
    title: "MiVLA: Towards Generalizable Vision-Language-Action Model with Human-Robot Mutual Imitation Pre-training",
    authorsBefore: "Zhenhan Yin, Xuanhan Wang, ",
    self: "Jiahao Jiang",
    authorsAfter: ", Kaiyuan Deng, Pengqi Chen, et al.",
    venue: "CVPR 2026 Findings",
    description: [
      "大规模人类视频和仿真数据为 VLA 预训练提供了可扩展的数据来源，但视角、外观与本体形态差异使这些经验很难直接迁移到真实机器人。MiVLA 从人手与机械臂之间共享的行为结构出发，探索如何将人类行为经验和机器人操作数据放进同一套预训练体系。",
      "方法通过人机互模仿与双向动作空间对齐，让模型在不同本体的示范之间学习可迁移的行为表示。真实人类视频的行为真实性与仿真数据的任务多样性由此相互补充，帮助模型适应新的视角、场景外观和机器人平台。",
    ],
    image: "/papers/mivla.png",
    imageAlt: "MiVLA 人机互模仿方法概览图",
    accent: "purple",
    links: [
      {
        label: "论文",
        href: "https://openaccess.thecvf.com/content/CVPR2026F/html/Yin_MiVLA_Towards_Generalizable_Vision-Language-Action_Model_with__Human-Robot_Mutual_Imitation_CVPRF_2026_paper.html",
      },
      { label: "arXiv", href: "https://arxiv.org/abs/2512.15411" },
      { label: "模型", href: "https://huggingface.co/Jingkuan/MiVLA" },
    ],
  },
  {
    id: "internvla",
    title: "InternVLA-A1.5: Unifying Understanding, Latent Foresight, and Action for Compositional Generalization",
    authorsBefore: "Haoxiang Ma, Junhao Cai, Xiaoxu Xu, et al., ",
    self: "Jiahao Jiang",
    authorsAfter: ", et al.",
    venue: "arXiv, 2026",
    description: [
      "统一的 VLA 模型既需要保留视觉语言模型的语义理解能力，也需要学习物理动态和连续控制。直接加入像素级未来预测容易造成多目标干扰并增加推理成本，因此 InternVLA-A1.5 将“理解、预见、行动”组织为相互协同但职责清晰的能力。",
      "模型在原生 VLM 骨干上持续学习视觉问答和子任务预测，并使用统一动作专家生成连续控制信号。未来信息由少量潜在查询在训练阶段提炼，部署时无需运行视频生成分支，从而兼顾复杂指令理解、长时序操作与实时控制。",
    ],
    image: "/papers/internvla.png",
    imageAlt: "InternVLA-A1.5 模型概览图",
    accent: "green",
    links: [
      { label: "论文", href: "https://arxiv.org/abs/2607.04988" },
      { label: "项目主页", href: "https://internrobotics.github.io/internvla-a15.github.io/" },
      { label: "代码", href: "https://github.com/InternRobotics/InternVLA-A-series" },
    ],
  },
  {
    id: "quantization",
    title: "针对低比特 Transformer 的无约束训练后量化",
    authorsBefore: "",
    self: "江佳浩",
    authorsAfter: "，尹鹏，王轩瀚，曾鹏鹏，宋井宽",
    venue: "《自动化学报》，录用，2026",
    description: [
      "Transformer 中 Softmax 与 GeLU 的长尾激活，在低比特下难以用均匀或 Log2 的固定间隔表示，导致裁剪误差与舍入误差难以兼顾。CFQuant 移除激活量化区间的结构约束，通过 Lloyd-Max 迭代自适应学习量化值与决策边界，仅需少量校准样本，无需重新训练模型。",
      "方法进一步用 ESA 对齐校准与推理分布，并以 MM-LUT 查表矩阵乘法加速低比特计算。Qwen3-8B 在 W4/A4 下的六项零样本平均准确率达 67.21%，较 PrefixQuant 提升 25.49 个百分点；DeiT-S 部署实验实现约 8× 模型压缩和 3.7× 端到端加速。",
    ],
    image: "/papers/cfquant.png",
    imageAlt: "CFQuant 无约束训练后量化框架概览图",
    accent: "orange",
    monogram: "PTQ",
    links: [
      { label: "DOI", href: "https://doi.org/10.16383/j.aas.c250702" },
    ],
  },
  {
    id: "wheat",
    title: "Pseudo-Label Refinement for Robust Wheat Head Segmentation via Two-Stage Hybrid Training",
    authorsBefore: "",
    self: "Jiahao Jiang",
    authorsAfter: ", Zhangrui Yang, Xuanhan Wang, Jingkuan Song",
    venue: "ICCV 2025 CVPPA Workshop",
    description: [
      "小麦穗分割面临标注规模有限、采集条件差异大以及伪标签噪声累积等问题。这项工作以 Global Wheat 竞赛场景为背景，研究如何更充分地利用未标注数据，获得对复杂田间图像更稳健的语义分割模型。",
      "方案以 SegFormer 为基础，结合两阶段混合训练、数据增强和迭代 teacher–student 自训练，在每轮训练中逐步修正伪标签并扩大有效监督。它更强调数据利用与训练流程的系统设计，也为类似的有限标注视觉任务提供了可迁移的思路。",
    ],
    image: "/papers/wheat.png",
    imageAlt: "小麦穗语义分割方法与结果图",
    accent: "yellow",
    links: [
      { label: "论文", href: "https://arxiv.org/abs/2512.11874" },
      { label: "Workshop", href: "https://cvppa2025.github.io/proceedings/" },
    ],
  },
];

export const experience = [
  {
    period: "2026.07 — 至今",
    organization: "上海人工智能实验室",
    role: "Research Intern · 物理智能中心",
    logo: "/logos/shanghai-ai-lab.webp",
    logoAlt: "上海人工智能实验室 Logo",
    media: {
      video: "/videos/a1_5.mp4",
      poster: "/videos/a1_5-poster.jpg",
      captions: "/videos/a1_5-overview.zh-CN.vtt",
      caption: "InternVLA-A1.5 · Model Overview",
      duration: "01:42",
    },
    project: null,
    points: [
      "参与下一代 InternVLA-A2 模型架构、训练方法与实验迭代。",
      "研究 Muon 在 VLA / MoT 训练中的收敛、吞吐、显存和下游表现。",
      "构建具身预训练数据自动标注 pipeline，并参与 InternVLA-A1.5 真机部署与 Demo。",
    ],
    detailedPoints: [
      {
        title: "InternVLA-A2 核心研发",
        body: "参与下一代 VLA / WAM 基础模型研发，负责模型架构与训练方法的设计、实现和实验验证，持续推进预训练、微调与评测流程迭代。",
      },
      {
        title: "Muon 优化器研究",
        body: "研究 Muon 在 VLA 与 MoT 训练中的适用性，搭建 AdamW / Muon 参数分组和消融流程，从收敛性、训练吞吐、显存占用及下游性能等维度评估配置。",
      },
      {
        title: "具身数据自动标注",
        body: "构建具身预训练数据自动标注 pipeline，基于 VLM 完成 subtask 切分与层级语义标注，并完善数据清洗、质量检查和训练格式转换流程。",
      },
      {
        title: "InternVLA-A1.5 真机验证",
        body: "参与真机实验测试与结果验证，协助完成模型在真实操作任务中的部署、测试和任务迭代优化。",
      },
      {
        title: "实体 Demo",
        body: "负责 InternVLA-A1.5 实体 Demo 的方案设计与搭建，推动模型能力转化为可展示、可复现的真机演示。",
      },
    ],
  },
  {
    period: "2025.03 — 2025.12",
    organization: "上海码极客人工智能科技有限公司",
    role: "算法工程师 · 具身智能方向",
    logo: null,
    logoAlt: "",
    media: {
      video: "/videos/boundless-large-model.mp4",
      poster: "/videos/boundless-large-model-poster.jpg",
      captions: "/videos/boundless-large-model-overview.zh-CN.vtt",
      caption: "多模态双机械臂协作系统 · 项目演示",
      duration: "01:43",
    },
    project: {
      title: "“大脑—小脑”多模态双机械臂协作系统",
      body: "面向智能化服务场景，构建由 LLM / VLM 与 VLA 协同的“大脑—小脑”多模态双机械臂系统：LLM / VLM 负责理解视觉与自然语言输入，并将复杂指令拆解为可执行的原子任务；VLA 将原子任务映射为机械臂动作序列。基于 LLaMA-Factory 对 PaliGemma2-3B 进行任务拆解微调，接入 Whisper / CosyVoice 完成语音交互，并通过 ROS、HTTP 与多进程通信打通模型服务、双臂控制和执行反馈，实现时延可控的复杂人机协作。",
      outcome: "相关成果：第一作者软件著作权 1 项；第一作者受理中专利 1 项。",
    },
    points: [
      "构建 LLM / VLM 与 VLA 协同的“大脑—小脑”多模态双机械臂系统。",
      "基于 LLaMA-Factory 微调 PaliGemma2-3B，并接入 Whisper / CosyVoice 与 ROS 执行链路。",
      "产出一项第一作者软件著作权与一项第一作者受理中专利。",
    ],
    detailedPoints: [],
  },
];

export const capabilities = [
  {
    title: "VLA / WAM 基础模型",
    items: ["VLA / VLM / WAM", "Mixture-of-Transformers", "Future 2D Visual Generation", "Future 3D World Modeling", "Continuous Action Generation"],
  },
  {
    title: "大模型 Infra",
    items: ["Distributed Training", "Multi-task Objectives", "Data Loading & Normalization", "AdamW / Muon Ablation"],
  },
  {
    title: "Embodied Data Pipeline",
    items: ["多源具身数据", "VLM 自动标注", "Subtask Segmentation", "Data Cleaning & Conversion"],
  },
  {
    title: "Simulation & Real-Robot",
    items: ["Evaluation / Deployment", "ROS 与双臂系统", "ARX / PiPer / LocoMan", "RoboTwin / LIBERO"],
  },
];

export const education = [
  {
    period: "2024.09 — 2027.03（预计）",
    school: "同济大学",
    detail: "电子与信息工程学院 · 电子信息硕士",
    note: "导师：宋井宽教授",
    logo: "https://xxgk.tongji.edu.cn/themes/124/userfiles/images/2020/11/5/650/duy147mnqmcailf.png",
    logoAlt: "同济大学校徽",
  },
  {
    period: "2020.09 — 2024.06",
    school: "南京航空航天大学",
    detail: "自动化学院 · 自动化学士 · 卓越计划",
    note: "专业排名 11 / 204 · 前 6%",
    logo: "https://nuaa.edu.cn/_upload/article/images/23/c5/fe0e593e4be58505b05bc1940aff/cd8aa9a1-72ab-4830-a115-7d653d333b0e.jpg",
    logoAlt: "南京航空航天大学校徽",
  },
];

export const awards = [
  {
    year: "2026",
    title: "CVPR RoboChallenge Competition",
    result: "4 / 100+ · 高校团队第 1",
    event: "CVPR 2026 Workshop · GigaBrain Challenge · Real-Robot Track",
    competition:
      "RoboChallenge 是 CVPR 2026 GigaBrain Challenge 的真实机器人评测赛道，基于 Table30 V2 开展全在线真机测试。参赛模型需要以单一模型完成 20+ 类多样化操作任务，综合检验感知、决策、控制与跨任务泛化能力。",
    achievement:
      "MagicBot 团队以 WSA₁ 为核心方案参赛，最终在 100+ 支队伍中获得总榜第 4，并取得高校团队第 1。",
    stats: [
      { label: "最终成绩", value: "4 / 100+" },
      { label: "高校团队", value: "第 1" },
      { label: "真机任务", value: "20+" },
    ],
    linkLabel: "查看官方榜单",
    href: "https://robochallenge.ai/competition/cvpr",
  },
  {
    year: "2026",
    title: "CVPR GigaBrain Challenge · RoboTwin Track",
    result: "第 3 名 · 官方得分 89.3",
    event: "CVPR 2026 Workshop · GigaBrain Challenge · Simulation Track",
    competition:
      "RoboTwin Track 面向 VLA 模型的仿真泛化评测，基准覆盖 50+ 个双臂协作任务与 5 种机器人平台，考察模型在复杂多任务操作中的泛化能力。",
    achievement:
      "MagicBot 团队使用 WSA₁ 参赛，最终获得赛道第 3 名，官方得分 89.3。",
    stats: [
      { label: "最终成绩", value: "第 3 名" },
      { label: "官方得分", value: "89.3" },
    ],
    linkLabel: "查看官方榜单",
    href: "https://huggingface.co/spaces/open-gigaai/CVPR-2026-RoboTwin-Track-LeaderBoard/blob/main/results.json",
  },
  {
    year: "2025",
    title: "Global Wheat Full Semantic Segmentation Competition",
    result: "2 / 142 · ICCV 2025 CVPPA",
    event: "Global Wheat 2025 · Full Semantic Segmentation",
    competition:
      "比赛聚焦复杂田间环境下的小麦器官像素级全语义分割，提供 1,096 张标注图像与 52,078 张未标注图像，重点考察低标注条件下的精细识别与跨环境泛化。",
    achievement:
      "方案最终在 142 位参赛者中获得第 2 名，测试集 mIoU 为 0.7099；后续整理为第一作者扩展摘要，发表于 ICCV 2025 CVPPA Workshop。",
    stats: [
      { label: "最终成绩", value: "2 / 142" },
      { label: "测试 mIoU", value: "0.7099" },
      { label: "成果发表", value: "ICCV CVPPA" },
    ],
    linkLabel: "查看论文",
    href: "https://arxiv.org/abs/2512.11874",
  },
];
