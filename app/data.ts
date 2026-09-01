export const profile = {
  name: "江佳浩",
  englishName: "Jiahao Jiang",
  role: "具身智能算法研究",
  focus: "VLA / WAM 基础模型 · 大模型 Infra",
  university: "同济大学",
  degree: "电子信息硕士",
  graduation: "预计 2027.03 毕业",
  current: "上海人工智能实验室",
  currentRole: "Research Intern · 物理智能中心 · 具身智能算法 · A1 Group",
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
    role: "Research Intern · 物理智能中心 · 具身智能算法 · A1 Group",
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
      "负责下一代通用具身基础模型 InternVLA-A2 核心研发，主要负责模型架构和训练方法的设计、实现与实验验证。",
      "开展训练策略研究与系统优化，覆盖 AdamW / Muon 混合优化、MoT 多损失梯度动态与 FSDP2 分布式训练。",
      "研发大规模具身训练数据自动化构建 Pipeline，支持 VLM 标注、生成式轨迹转换与人机 In-Context Learning 数据对构建。",
      "参与 InternVLA-A1.5 真机验证与部署，负责 Demo 设计与构建，并作为论文共同作者。",
    ],
    detailedPoints: [
      {
        title: "InternVLA-A 系列基础模型研发",
        body: "负责下一代通用具身基础模型 InternVLA-A2 核心研发，主要负责模型架构和训练方法的设计、实现与实验验证，推进模型预训练、微调及评测流程的迭代。",
      },
      {
        title: "训练 Infra",
        body: "开展训练策略研究工作与系统优化，设计 AdamW / Muon 混合优化及参数分组策略，分析 MoT 多损失梯度动态，并优化 FSDP2 分布式训练、显存占用与训练吞吐，提升训练稳定性与资源利用率。",
      },
      {
        title: "数据构建",
        body: "负责研发大规模具身训练数据自动化构建 Pipeline，基于 VLM 全自动完成具身视频的任务解析、精确的 subtask 切分与层级 Caption 语义标注；通过图像生成和视频生成模型将机器人轨迹转换为任务对齐的第一视角人类示范，构建人机 In-Context Learning 数据对。",
      },
      {
        title: "InternVLA-A1.5 真机验证",
        body: "参与 InternVLA-A1.5 真机实验测试与结果验证，协助完成模型在真机操作任务中的部署、测试及任务迭代优化，并负责 Demo 演示的设计与构建；InternVLA-A1.5 论文共同作者。",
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
    logo: "/logos/tongji.png",
    logoAlt: "同济大学校徽",
  },
  {
    period: "2020.09 — 2024.06",
    school: "南京航空航天大学",
    detail: "自动化学院 · 自动化学士 · 卓越计划",
    note: "专业排名 11 / 204 · 前 6%",
    logo: "/logos/nuaa.jpg",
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

export const englishProfile = {
  ...profile,
  name: profile.englishName,
  role: "Embodied AI Research",
  focus: "VLA & World-Action Models · Training & Deployment Infrastructure",
  university: "Tongji University",
  degree: "M.Eng. in Electronic Information",
  graduation: "Expected Mar 2027",
  current: "Shanghai AI Laboratory",
  currentRole: "Research Intern · Physical Intelligence Center · Embodied AI Algorithms · A1 Group",
  location: "Shanghai, China",
};

export const englishResearchOverview =
  "My research asks how robots can reason about spatial and physical change, then transfer prior experience to new tasks, scenes, and embodiments. I work on VLA and WAM foundation models, human-robot mutual imitation, latent foresight, and efficient model deployment, building on earlier work in visual learning and semi-supervised semantic segmentation.";

export const englishPublications = [
  {
    ...publications[0],
    description: [
      "Most robot foundation models predict actions directly from 2D observations and language instructions, without explicitly modeling how those actions will change the 3D world. WSA₁ asks whether a robot can anticipate future spatial states before acting, so that predicted world changes and action generation constrain one another.",
      "WSA₁ introduces 3D-centric World-Spatial-Action modeling, jointly connecting future 2D visual observations, future 3D world states, and continuous actions. The framework learns spatial regularities from large-scale, heterogeneous demonstrations and transfers them across tasks and robot embodiments.",
      "WSA₁ reaches 93.1% success on RoboTwin 2.0 and 98.2% on LIBERO, while improving real-world robot-control performance by 20% on average over representative baselines. Built around WSA₁, our team placed 4th overall—and 1st among university teams—in the CVPR 2026 RoboChallenge.",
    ],
    imageAlt: "Overview of the WSA₁ model",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2607.03941" },
      { label: "Project", href: "https://zaleni.github.io/WSA1/" },
      { label: "Code", href: "https://github.com/zaleni/WSA" },
      { label: "Models", href: "https://huggingface.co/collections/zaleni/wsa1" },
      { label: "RoboChallenge", href: "https://robochallenge.ai/competition/cvpr" },
    ],
  },
  {
    ...publications[1],
    description: [
      "Human videos and simulated robot data offer scalable sources for VLA pre-training, yet differences in viewpoint, appearance, and embodiment make this experience difficult to transfer directly to real robots. MiVLA begins with the behavioral structure shared by human hands and robot arms, bringing human and robot demonstrations into a unified pre-training framework.",
      "Through human-robot mutual imitation and bidirectional alignment between their action spaces, MiVLA learns transferable behavioral representations across embodiments. The behavioral fidelity of real human video and the task diversity of simulation therefore complement one another, improving generalization to new viewpoints, visual domains, and robot platforms.",
    ],
    imageAlt: "Overview of human-robot mutual imitation in MiVLA",
    links: [
      { label: "Paper", href: publications[1].links[0].href },
      { label: "arXiv", href: "https://arxiv.org/abs/2512.15411" },
      { label: "Models", href: "https://huggingface.co/Jingkuan/MiVLA" },
    ],
  },
  {
    ...publications[2],
    authorsBefore: "Haoxiang Ma, Junhao Cai, Xiaoxu Xu, …, ",
    self: "Jiahao Jiang",
    authorsAfter: ", et al.",
    description: [
      "A unified VLA model must preserve the semantic priors of a pretrained vision-language model while also learning physical dynamics and continuous control. Pixel-level future prediction can introduce objective interference and substantial inference cost, so InternVLA-A1.5 organizes understanding, foresight, and action as complementary capabilities with clearly separated roles.",
      "Built on a native VLM backbone, the model continues learning visual question answering and subtask prediction while a lightweight unified expert generates continuous actions. A small set of latent queries distills task-relevant future information during training; the video-generation branch is removed at inference, preserving complex-instruction understanding, long-horizon execution, and real-time control.",
    ],
    imageAlt: "Overview of the InternVLA-A1.5 model",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2607.04988" },
      { label: "Project", href: "https://internrobotics.github.io/internvla-a15.github.io/" },
      { label: "Code", href: "https://github.com/InternRobotics/InternVLA-A-series" },
    ],
  },
  {
    ...publications[3],
    title: "Constraint-free Post-training Quantization for Low-bit Transformer",
    authorsBefore: "",
    self: "Jiahao Jiang",
    authorsAfter: ", Peng Yin, Xuanhan Wang, Pengpeng Zeng, Jingkuan Song",
    venue: "Accepted by Acta Automatica Sinica, 2026",
    description: [
      "The long-tailed Softmax and GeLU activations in Transformers are difficult to represent at low bit widths with uniformly spaced or Log2-constrained quantization levels, making clipping and rounding errors hard to balance. CFQuant removes structural constraints on activation quantization intervals and uses Lloyd-Max iterations to learn quantization values and decision boundaries from a small calibration set, without model retraining.",
      "CFQuant further introduces an efficient scale-shift algorithm (ESA) to reduce the distribution shift between calibration and inference, together with lookup-table matrix multiplication (MM-LUT) for efficient low-bit computation. At W4/A4, Qwen3-8B achieves 67.21% average zero-shot accuracy across six tasks, 25.49 percentage points above PrefixQuant; on DeiT-S, deployment experiments deliver about 8× model compression and 3.7× end-to-end speedup.",
    ],
    imageAlt: "Overview of the CFQuant constraint-free post-training quantization framework",
  },
  {
    ...publications[4],
    description: [
      "Wheat-head segmentation is challenged by limited annotations, shifts in acquisition conditions, and accumulated noise in pseudo-labels. Developed for the Global Wheat competition, this work studies how unlabeled data can be used more effectively to build semantic-segmentation models that remain robust in complex field imagery.",
      "The method combines a SegFormer backbone with two-stage hybrid training, extensive augmentation, and an iterative teacher-student self-training loop that progressively refines pseudo-labels and expands effective supervision. Its emphasis on systematic data use and training design also offers a transferable recipe for other vision tasks with scarce annotations.",
    ],
    imageAlt: "Method and qualitative results for wheat-head semantic segmentation",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2512.11874" },
      { label: "Workshop", href: "https://cvppa2025.github.io/proceedings/" },
    ],
  },
] satisfies typeof publications;

export const englishExperience = [
  {
    ...experience.at(0)!,
    period: "Jul 2026 — Present",
    organization: "Shanghai AI Laboratory",
    role: "Research Intern · Physical Intelligence Center · Embodied AI Algorithms · A1 Group",
    logoAlt: "Shanghai AI Laboratory logo",
    media: {
      ...experience[0].media,
      captions: "/videos/a1_5-overview.en.vtt",
      caption: "InternVLA-A1.5 · Model Overview",
    },
    points: [
      "Lead core R&D for InternVLA-A2, with primary responsibility for model-architecture and training-method design, implementation, and experimental validation.",
      "Develop training strategies and system optimizations spanning AdamW/Muon hybrid optimization, MoT multi-loss gradient dynamics, and FSDP2 distributed training.",
      "Build an automated large-scale embodied-data pipeline for VLM annotation, generative trajectory conversion, and paired human-robot in-context learning data.",
      "Validate and deploy InternVLA-A1.5 on real robots, design its demo, and contribute as a paper co-author.",
    ],
    detailedPoints: [
      {
        title: "InternVLA-A Foundation Models",
        body: "Lead core R&D for the next-generation generalist embodied foundation model InternVLA-A2, with primary responsibility for model-architecture and training-method design, implementation, and experimental validation while advancing its pre-training, fine-tuning, and evaluation pipelines.",
      },
      {
        title: "Training Infrastructure",
        body: "Research training strategies and optimize the system stack: design an AdamW/Muon hybrid optimizer and parameter-grouping strategy, analyze multi-loss gradient dynamics in MoT, and optimize FSDP2 distributed training, memory use, and throughput to improve stability and resource utilization.",
      },
      {
        title: "Large-Scale Embodied Data Pipeline",
        body: "Develop an automated pipeline for large-scale embodied training data. A VLM parses tasks, performs precise subtask segmentation, and produces hierarchical captions; image- and video-generation models then convert robot trajectories into task-aligned egocentric human demonstrations, creating paired human-robot in-context learning data.",
      },
      {
        title: "Real-Robot Validation for InternVLA-A1.5",
        body: "Contribute to InternVLA-A1.5 real-robot testing and result validation, support deployment, testing, and iterative task optimization, and take responsibility for demo design and construction; co-author of the InternVLA-A1.5 paper.",
      },
    ],
  },
  {
    ...experience.at(1)!,
    period: "Mar 2025 — Dec 2025",
    organization: "上海码极客人工智能科技有限公司",
    role: "Algorithm Engineer · Embodied AI",
    media: {
      ...experience[1].media,
      captions: "/videos/boundless-large-model-overview.en.vtt",
      caption: "Multimodal Dual-Arm Collaboration System · Project Demo",
    },
    project: {
      title: "Multimodal Dual-Arm “Brain–Cerebellum” Collaboration System",
      body: "Built a multimodal dual-arm system for intelligent service scenarios, coupling LLM/VLM reasoning with VLA control. The LLM/VLM stack interprets visual and natural-language inputs and decomposes complex instructions into executable atomic tasks; the VLA maps those tasks to robot-arm action sequences. I fine-tuned PaliGemma2-3B with LLaMA-Factory for task decomposition, integrated Whisper and CosyVoice for speech interaction, and connected model services, dual-arm control, and execution feedback through ROS, HTTP, and multiprocessing communication for latency-controlled human-robot collaboration.",
      outcome: "Outputs: one first-author software copyright registration and one first-author patent application accepted for examination.",
    },
    points: [
      "Built a multimodal dual-arm system coupling LLM/VLM planning with VLA control.",
      "Fine-tuned PaliGemma2-3B with LLaMA-Factory and integrated Whisper, CosyVoice, and the ROS execution stack.",
      "Produced one first-author software copyright registration and one first-author patent application accepted for examination.",
    ],
  },
];

export const englishEducation = [
  {
    ...education[0],
    period: "Sep 2024 — Mar 2027 (expected)",
    school: "Tongji University",
    detail: "College of Electronic and Information Engineering · M.Eng. in Electronic Information",
    note: "Advisor: Prof. Jingkuan Song",
    logoAlt: "Tongji University emblem",
  },
  {
    ...education[1],
    period: "Sep 2020 — Jun 2024",
    school: "Nanjing University of Aeronautics and Astronautics",
    detail: "College of Automation Engineering · B.Eng. in Automation · Excellence Program",
    note: "Ranked 11 / 204 · Top 6%",
    logoAlt: "Nanjing University of Aeronautics and Astronautics emblem",
  },
] satisfies typeof education;

export const englishAwards = [
  {
    ...awards[0],
    result: "4 / 100+ · 1st among university teams",
    event: "CVPR 2026 Workshop · GigaBrain Challenge · Real-Robot Track",
    competition:
      "RoboChallenge is the real-robot evaluation track of the CVPR 2026 GigaBrain Challenge. Conducted through fully online evaluation on Table30 V2, it requires a single model to complete more than 20 diverse manipulation tasks, jointly testing perception, decision-making, control, and cross-task generalization.",
    achievement:
      "The MagicBot team competed with WSA₁ as its core model, placing 4th overall among more than 100 teams and 1st among university teams.",
    stats: [
      { label: "Overall", value: "4 / 100+" },
      { label: "University teams", value: "1st" },
      { label: "Real-robot tasks", value: "20+" },
    ],
    linkLabel: "Official leaderboard",
  },
  {
    ...awards[1],
    result: "3rd place · Official score 89.3",
    event: "CVPR 2026 Workshop · GigaBrain Challenge · Simulation Track",
    competition:
      "The RoboTwin Track evaluates the generalization of VLA models in simulation across more than 50 bimanual manipulation tasks and five robot platforms, emphasizing complex multi-task control and cross-embodiment generalization.",
    achievement:
      "The MagicBot team competed with WSA₁ and placed 3rd in the track with an official score of 89.3.",
    stats: [
      { label: "Placement", value: "3rd" },
      { label: "Official score", value: "89.3" },
    ],
    linkLabel: "Official leaderboard",
  },
  {
    ...awards[2],
    competition:
      "The competition focused on pixel-level semantic segmentation of wheat organs under challenging field conditions. With 1,096 annotated and 52,078 unlabeled images, it emphasized fine-grained recognition and cross-environment generalization under limited supervision.",
    achievement:
      "Our solution placed 2nd among 142 participants with a test mIoU of 0.7099. The work was subsequently published as a first-author extended abstract at the ICCV 2025 CVPPA Workshop.",
    stats: [
      { label: "Placement", value: "2 / 142" },
      { label: "Test mIoU", value: "0.7099" },
      { label: "Publication", value: "ICCV CVPPA" },
    ],
    linkLabel: "View paper",
  },
] satisfies typeof awards;
