export type ProfileData = {
  name: string;
  englishName: string;
  role: string;
  focusLines: string[];
  university: string;
  degreeLines: string[];
  current: string;
  currentRoleLines: string[];
  location: string;
  email: string;
  github: string;
  huggingFace: string;
};

export type PublicationLink = {
  label: string;
  href: string;
};

export type PublicationItem = {
  id: string;
  title: string;
  authorsBefore: string;
  self: string;
  authorsAfter: string;
  authorNote?: string;
  venue: string;
  secondaryMeta?: string;
  roleTag?: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  links: PublicationLink[];
};

export type ExperienceMedia = {
  video: string;
  poster: string;
  captions: string;
  caption: string;
  duration: string;
};

export type ExperienceDetailPoint = {
  title: string;
  body: string;
  secondaryBody?: string;
};

export type ExperienceProject = {
  title: string;
  body: string;
  outcome: string;
};

export type ExperienceItem = {
  period: string;
  organization: string;
  role: string;
  logo: string | null;
  logoAlt: string;
  media: ExperienceMedia;
  project: ExperienceProject | null;
  detailedPoints: ExperienceDetailPoint[];
};

export type EducationItem = {
  period: string;
  school: string;
  detail: string;
  advisor?: string;
  honors: string;
  logo: string;
  logoAlt: string;
};

export type AwardStat = {
  label: string;
  value: string;
};

export type AwardItem = {
  year: string;
  title: string;
  badge?: string;
  event: string;
  summary: string;
  stats: AwardStat[];
  linkLabel?: string;
  href?: string;
};

export const profile: ProfileData = {
  name: "江佳浩",
  englishName: "Jiahao Jiang",
  role: "具身智能算法研究",
  focusLines: ["VLA / WAM 基础模型", "大规模具身预训练与数据"],
  university: "同济大学",
  degreeLines: ["电子信息硕士 · 预计 2027.03 毕业"],
  current: "上海人工智能实验室",
  currentRoleLines: ["物理智能中心", "Physical Intelligence Team"],
  location: "上海",
  email: "zaleni233@outlook.com",
  github: "https://github.com/zaleni",
  huggingFace: "https://huggingface.co/zaleni",
};

export const englishProfile: ProfileData = {
  ...profile,
  name: profile.englishName,
  role: "Embodied AI Research",
  focusLines: ["VLA & World-Action Models", "Large-Scale Embodied Pre-training"],
  university: "Tongji University",
  degreeLines: ["M.Eng. in Electronic Information", "Expected Mar 2027"],
  current: "Shanghai AI Laboratory",
  currentRoleLines: ["Research Intern", "Physical Intelligence Team"],
  location: "Shanghai, China",
};

export const researchOverview =
  "研究围绕通用机器人操作展开，关注从大规模跨本体具身数据构建、世界-动作联合建模与统一自回归推理，到多本体仿真评测与真机闭环部署的完整技术链路。";

export const englishResearchOverview =
  "My research centers on generalist robotic manipulation—spanning large-scale cross-embodiment data construction, bidirectional world-action modeling, unified autoregressive reasoning, and closed-loop real-robot deployment.";

export const publications: PublicationItem[] = [
  {
    id: "wsa1",
    title: "WSA₁: A 3D-Centric World-Spatial-Action Model for Generalizable Robot Control",
    authorsBefore: "",
    self: "Jiahao Jiang",
    authorsAfter: ", Jianing Zhang, Zhenhan Yin, Ruidong Chen, et al.",
    venue: "ICLR 2027 Under Review",
    secondaryMeta: "arXiv, 2026",
    roleTag: "第一作者",
    summary:
      "针对现有世界-动作模型多停留在单向“世界→动作”预测、缺乏动作因果闭环的问题，提出以 3D 空间为中心的双向 World–Spatial–Action 框架，通过 MoT 架构与双向注意力掩码联合建模动作条件 3D 世界演变、3D 引导 2D 未来视觉与连续动作解码。仅用 6,000+ 小时虚实与人机混合数据（真机仅 1,000 小时），3B / 6B 模型即在仿真、分布外泛化与多本体真机操控中大幅领先，并获 CVPR 2026 RoboChallenge 总榜第 4、高校团队第 1。",
    highlights: [
      "RoboTwin 2.0 均分 93.3%",
      "LIBERO 98.2%",
      "真机 7 任务均分 80.5%（超 π0.5 +25.0pp）",
      "RoboChallenge 全球第 4 / 300+（高校第 1）",
    ],
    image: "/papers/wsa.png",
    imageAlt: "WSA₁ 模型概览图",
    links: [
      { label: "论文", href: "https://arxiv.org/abs/2607.03941" },
      { label: "项目主页", href: "https://zaleni.github.io/WSA1/" },
      { label: "代码", href: "https://github.com/zaleni/WSA" },
      { label: "模型", href: "https://huggingface.co/collections/zaleni/wsa1" },
      { label: "RoboChallenge", href: "https://robochallenge.ai/competition/cvpr" },
    ],
  },
  {
    id: "sagevla-a2",
    title: "SageVLA-A2: Zero-Shot Instruction Following with Unified Autoregressive Reasoning",
    authorsBefore: "Haoxiang Ma†, ",
    self: "Jiahao Jiang*",
    authorsAfter: ", Liqun He*, Xiaoxu Xu*, et al.",
    authorNote: "† Project Lead · * Core Contributor",
    venue: "arXiv:2612.06090 · 2026",
    secondaryMeta: "已开源",
    roleTag: "第二作者 · 核心成员",
    summary:
      "现有 VLA 与 WAM 尽管架构不断演进，但大多仍将机器人学习简化为短视窗动作模仿，仅依赖稀疏的单模态动作监督与逐任务微调，丢弃了长程任务进度、物理动态与动作后果；同时既往多模态方法常将视觉预测与控制拆分于外部模型或独立专家中，难以在同一目标下共享表征。SageVLA-A2 围绕“训练数据的组织方式决定模型所学”的理念，基于 Qwen3.5-4B 与 825M 轻量 Flow Matching 动作专家提出统一自回归（Any-to-Any）具身推理框架，在共享词表内联合建模长视觉历史（≤32 帧）、结构化文本推理（Memory / Scene / Subtask）、未来图像与离散动作，并混训正逆向动力学（FDM / IDM）。经约 18,000 小时操控数据与 3M 多模态 QA 预训练后，单一权重即可在真机零样本执行全新任务、借助视觉历史在线纠错，并高效迁移至复杂微调任务与未见灵巧手。",
    highlights: [
      "真机新任务零样本 80.7%（超 π0.5 +39.8pp）",
      "在线失败纠错 93.3%",
      "真机微调均分 83.3%",
      "RoboDojo 记忆榜第 1（58.7%）",
    ],
    image: "/papers/sagevla-a2.png",
    imageAlt: "SageVLA-A2 统一自回归具身基座概览图",
    links: [
      { label: "论文", href: "https://arxiv.org/abs/2612.06090" },
      { label: "项目主页", href: "https://sage-physicalai.github.io/sagevla-a2/" },
      { label: "代码", href: "https://github.com/Sage-PhysicalAI/SageVLA-A-series" },
      { label: "模型", href: "https://huggingface.co/collections/InternRobotics/sagevla-a2" },
    ],
  },
  {
    id: "internvla",
    title: "InternVLA-A1.5: Unifying Understanding, Latent Foresight, and Action for Compositional Generalization",
    authorsBefore: "Haoxiang Ma, Junhao Cai, Xiaoxu Xu, Hao Li, ",
    self: "Jiahao Jiang",
    authorsAfter: ", Yuyin Yang, et al.",
    venue: "ICRA 2027 Under Review",
    secondaryMeta: "arXiv, 2026 · GitHub 500+ Stars",
    summary:
      "在原生 VLM 骨干上联合训练 3M 多模态 QA 与 1.2M 操控轨迹以保持通用语义，并引入少量可学习 Foresight Tokens 在训练期隐式蒸馏冻结视频世界模型（Wan2.2）的物理动力学。部署时彻底移除视频生成分支，兼顾约 0.1 秒/步的实时闭环控制与长程泛化能力，在六大仿真基准综合领先，并稳定完成真机未见指令组合与 13 步长程化学实验操作。",
    highlights: [
      "LIBERO 98.9% · RoboTwin 93.3% / 93.0%",
      "真机组合泛化均分 76.3%（超 π0.5 +18.4pp）",
      "13 步长程化学实验稳定执行",
    ],
    image: "/papers/internvla.png",
    imageAlt: "InternVLA-A1.5 模型概览图",
    links: [
      { label: "论文", href: "https://arxiv.org/abs/2607.04988" },
      { label: "项目主页", href: "https://internrobotics.github.io/internvla-a15.github.io/" },
      { label: "代码", href: "https://github.com/InternRobotics/InternVLA-A-series" },
      { label: "模型", href: "https://huggingface.co/collections/InternRobotics/internvla-a15" },
    ],
  },
  {
    id: "mivla",
    title: "MiVLA: Towards Generalizable Vision-Language-Action Model with Human-Robot Mutual Imitation Pre-training",
    authorsBefore: "Zhenhan Yin, Xuanhan Wang, ",
    self: "Jiahao Jiang",
    authorsAfter: ", Kaiyuan Deng, Pengqi Chen, et al.",
    venue: "CVPR 2026 Findings",
    summary:
      "面向真实机器人数据稀缺与跨视角、跨本体泛化难题，利用人手与机械臂末端执行器的双向运动学对齐，提出人机互模仿预训练框架 MiVLA。联合利用约 900 小时真实人类视频与多本体仿真数据，在零真机数据预训练条件下即可有效迁移至 ARX5、PiPER 及未见四足双臂 LocoMan 等异构机器人平台。",
    highlights: [
      "零真机数据预训练（~900h 人机融合数据）",
      "仿真提升 +25% · 真机提升 +14%",
      "未见四足双臂 LocoMan 50%（π0.5 为 20%）",
    ],
    image: "/papers/mivla.png",
    imageAlt: "MiVLA 人机互模仿方法概览图",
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
    id: "quantization",
    title: "针对低比特 Transformer 的无约束训练后量化",
    authorsBefore: "",
    self: "江佳浩",
    authorsAfter: "，尹鹏，王轩瀚，曾鹏鹏，宋井宽",
    venue: "《自动化学报》(CCF-A 中文 / T1), 2026",
    secondaryMeta: "已录用",
    roleTag: "第一作者",
    summary:
      "针对 Transformer 中 Softmax 与 GeLU 长尾激活在低比特下难以兼顾裁剪与舍入误差的问题，提出无约束训练后量化方法 CFQuant。通过 Lloyd-Max 迭代自适应学习量化值与决策边界，结合高效尺度偏移算法（ESA）对齐校准与推理分布，并以查找表矩阵乘法（MM-LUT）加速低比特计算，仅需少量校准样本即可大幅提升量化精度与边缘部署效率。",
    highlights: [
      "Qwen3-8B W4/A4 六项零样本均分 67.21%（超 PrefixQuant +25.49pp）",
      "DeiT-S 约 8× 模型压缩 · 3.7× 端到端加速",
    ],
    image: "/papers/cfquant.png",
    imageAlt: "CFQuant 无约束训练后量化框架概览图",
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
    roleTag: "第一作者",
    summary:
      "面向复杂田间低标注条件下的小麦器官精细语义分割（1,096 张标注图像与 52,078 张未标注图像），以 SegFormer 为骨干结合两阶段混合训练与迭代 teacher–student 伪标签修正，有效缓解伪标签噪声累积并提升跨环境泛化，在 Global Wheat 2025 国际竞赛中获得第 2 名。",
    highlights: [
      "Global Wheat 2025 全球第 2 / 142",
      "测试集 mIoU 0.7099",
    ],
    image: "/papers/wheat.png",
    imageAlt: "小麦穗语义分割方法与结果图",
    links: [
      { label: "论文", href: "https://arxiv.org/abs/2512.11874" },
      { label: "Workshop", href: "https://cvppa2025.github.io/proceedings/" },
    ],
  },
];

export const englishPublications: PublicationItem[] = [
  {
    ...publications[0],
    roleTag: "First Author",
    summary:
      "Existing world-action models largely follow a one-way world-to-action paradigm without verifying whether generated actions align with predicted physical evolution. WSA₁ introduces a 3D-centric bidirectional World–Spatial–Action architecture using Mixture-of-Transformers and structured masking to couple action-conditioned 3D world states, 3D-guided 2D future visual prediction, and continuous control. Pre-trained on 6,000+ hours of mixed demonstrations (only 1,000h real-robot), our 3B/6B models surpass larger WAMs across simulation and real-robot tasks, placing 4th overall (1st among university teams) in the CVPR 2026 RoboChallenge.",
    highlights: [
      "RoboTwin 2.0: 93.3%",
      "LIBERO: 98.2%",
      "Real-Robot 7-Task Avg: 80.5% (+25.0pp vs. π0.5)",
      "RoboChallenge 4th / 300+ (#1 University)",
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
    secondaryMeta: "Open-Source",
    roleTag: "2nd Author · Core Contributor",
    summary:
      "Although VLAs and WAMs have evolved rapidly in architecture, most still cast robot learning as short-horizon imitation with sparse single-modality motor supervision and task-specific SFT—discarding long-horizon task progress, physical dynamics, and action consequences—while prior multimodal designs separate visual prediction and control across external models or disjoint experts. Centered on how embodied training data are organized, SageVLA-A2 formulates robot learning as unified any-to-any autoregressive reasoning within one Qwen3.5-4B token space paired with an 825M flow-matching action expert, jointly modeling up to 32 frames of visual history, structured text reasoning (Memory, Scene, Subtask), future images, and discrete actions under bidirectional FDM/IDM dynamics. Pre-trained on ~18,000 hours of robot demonstrations and 3M multimodal QA pairs, a single checkpoint executes novel real-robot tasks zero-shot, recovers from failures via visual history, and transfers cleanly to specialized tasks and unseen dexterous hands.",
    highlights: [
      "Real-Robot Zero-Shot: 80.7% (+39.8pp vs. π0.5)",
      "Online Self-Correction: 93.3%",
      "Real-Robot SFT Avg: 83.3%",
      "RoboDojo Memory #1 (58.7%)",
    ],
    imageAlt: "Overview of the SageVLA-A2 unified autoregressive embodied model",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2612.06090" },
      { label: "Project", href: "https://sage-physicalai.github.io/sagevla-a2/" },
      { label: "Code", href: "https://github.com/Sage-PhysicalAI/SageVLA-A-series" },
      { label: "Models", href: "https://huggingface.co/collections/InternRobotics/sagevla-a2" },
    ],
  },
  {
    ...publications[2],
    summary:
      "InternVLA-A1.5 preserves native VLM semantics via co-training on 3M multimodal QA pairs and 1.2M robot episodes while attaching a lightweight unified expert for continuous control. Learnable Foresight Tokens distill world-model dynamics from a frozen video generator (Wan2.2) during training and incur zero video-generation overhead at inference (~0.1s/step), leading overall across six simulation benchmarks while delivering strong compositional generalization and 13-step long-horizon execution on real robots.",
    highlights: [
      "LIBERO: 98.9% · RoboTwin 2.0: 93.3% Clean / 93.0% Rand",
      "Real-Robot Compositional Avg: 76.3% (+18.4pp vs. π0.5)",
      "13-Step Long-Horizon Chemistry Manipulation",
    ],
    imageAlt: "Overview of the InternVLA-A1.5 model",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2607.04988" },
      { label: "Project", href: "https://internrobotics.github.io/internvla-a15.github.io/" },
      { label: "Code", href: "https://github.com/InternRobotics/InternVLA-A-series" },
      { label: "Models", href: "https://huggingface.co/collections/InternRobotics/internvla-a15" },
    ],
  },
  {
    ...publications[3],
    summary:
      "To overcome real-robot data scarcity and cross-embodiment domain gaps, MiVLA aligns human hands and robot end-effectors bidirectionally in a shared action space for human-robot mutual imitation pre-training. Pre-trained on ~900 hours of egocentric human video and simulated trajectories with zero real-robot pre-training, it transfers effectively to ARX5, PiPER, and the unseen quadruped dual-arm LocoMan platform.",
    highlights: [
      "Zero real-robot pre-training (~900h mixed data)",
      "+25% Sim · +14% Real improvement",
      "Unseen LocoMan: 50% (vs. 20% for π0.5)",
    ],
    imageAlt: "Overview of human-robot mutual imitation in MiVLA",
    links: [
      { label: "Paper", href: publications[3].links[0].href },
      { label: "arXiv", href: "https://arxiv.org/abs/2512.15411" },
      { label: "Models", href: "https://huggingface.co/Jingkuan/MiVLA" },
    ],
  },
  {
    ...publications[4],
    title: "Constraint-free Post-training Quantization for Low-bit Transformer",
    authorsBefore: "",
    self: "Jiahao Jiang",
    authorsAfter: ", Peng Yin, Xuanhan Wang, Pengpeng Zeng, Jingkuan Song",
    venue: "Acta Automatica Sinica (CCF-A Chinese / T1), 2026",
    secondaryMeta: "Accepted",
    roleTag: "First Author",
    summary:
      "CFQuant removes structural interval constraints on long-tailed Softmax and GeLU activations in low-bit Transformers, using Lloyd-Max iterations to adaptively learn quantization values and decision boundaries from a small calibration set without retraining. Combined with efficient scale-shift alignment (ESA) and lookup-table matrix multiplication (MM-LUT), it preserves zero-shot accuracy while accelerating edge deployment.",
    highlights: [
      "Qwen3-8B W4/A4 Zero-Shot Avg: 67.21% (+25.49pp vs. PrefixQuant)",
      "DeiT-S ~8× compression · 3.7× end-to-end speedup",
    ],
    imageAlt: "Overview of the CFQuant constraint-free post-training quantization framework",
  },
  {
    ...publications[5],
    roleTag: "First Author",
    summary:
      "Developed for pixel-level wheat-organ segmentation under scarce annotations (1,096 labeled and 52,078 unlabeled field images), this work pairs a SegFormer backbone with two-stage hybrid training and iterative teacher-student pseudo-label refinement, placing 2nd among 142 participants in the Global Wheat 2025 competition.",
    highlights: [
      "Global Wheat 2025: 2nd / 142",
      "Test mIoU: 0.7099",
    ],
    imageAlt: "Method and qualitative results for wheat-head semantic segmentation",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2512.11874" },
      { label: "Workshop", href: "https://cvppa2025.github.io/proceedings/" },
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    period: "2026.07 — 至今",
    organization: "上海人工智能实验室",
    role: "科研实习生 · 物理智能中心 · Physical Intelligence Team",
    logo: "/logos/shanghai-ai-lab.webp",
    logoAlt: "上海人工智能实验室 Logo",
    media: {
      video: "/videos/sagevla-a2.mp4",
      poster: "/videos/sagevla-a2-poster.jpg",
      captions: "/videos/sagevla-a2-overview.zh-CN.vtt",
      caption: "SageVLA-A2 · Model Overview",
      duration: "01:47",
    },
    project: null,
    detailedPoints: [
      {
        title: "SageVLA-A2 统一自回归具身基座研发",
        body: "面向现有 VLA / WAM 依赖短视窗单模态动作监督与逐任务微调、且多模态目标割裂难以实现新任务零样本泛化的核心问题，作为核心成员负责开源具身基座 SageVLA-A2（InternVLA-A2）的架构与训练策略设计。基于 Qwen3.5-4B 与 825M 轻量 Flow Matching 动作专家，在共享词表内统一建模 ≤32 帧视觉历史、三段式结构化推理（Memory / Scene / Subtask）、未来图像与离散动作，并通过正逆向动力学（FDM / IDM）混训内化物理规律与目标规划，推理期支持显式推理与低时延直出（128.6 ms）按需切换。",
        secondaryBody:
          "参与仿真基准与双臂真机（ARX-ACONE / ARX-LIFT2、未见 Wuji 灵巧手）闭环评测部署：单一预训练权重在真机全新任务零样本均分达 80.7%（超同数据 π0.5 +39.8pp），依托视觉历史实现失败在线自纠错（93.3%），在解线缆、MOF 反应搭建与灵巧手拧瓶盖等微调任务均分达 83.3%，并在 RoboDojo 记忆任务（58.7%，全榜第 1）与 X2Real Mobile（76.7%）领先。",
      },
      {
        title: "万小时级具身预训练与数据体系",
        body: "主导 18,000+ 小时多源跨本体轨迹与 3M 多模态 QA 预训练数据体系研发，构建夹爪边界切分、VLM 结构化推理标注与规则自动质检管线，并基于生成模型将机器人轨迹合成为第一视角人类示范视频；结合单阶段多目标损失平衡与 Muon / AdamW、FSDP2 完成大规模长序列稳定联训。",
      },
      {
        title: "InternVLA-A1.5 后训练与真机验证",
        body: "围绕原生 VLM 联合 VQA 与 Foresight Tokens 隐式蒸馏视频世界动力学的 MoT 基座架构，负责下游任务后训练适配、多仿真基准评测与关键消融分析；承担双臂真机（ARX AC One / Lift2）部署调优与 13 步长程化学实验 Demo 构建，模型真机组合泛化均分达 76.3%（超 π0.5 +18.4pp）。",
      },
    ],
  },
  {
    period: "2025.03 — 2025.12",
    organization: "上海码极客人工智能科技有限公司",
    role: "具身智能算法实习生",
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
      body: "面向办公茶歇场景，基于 ROS、HTTP 与多进程通信搭建双机械臂协作闭环，串联语音交互、任务解析、货架抓取、桌面整理与状态反馈。接入 Whisper 语音识别并通过 SGLang 部署 LLM 服务，结合 Prompt Engineering 将用户指令解析为包含商品、数量与库存状态的标准化 JSON 任务；构建 VLM + VLA“大脑—小脑”分层控制架构，将任务拆解为自然语言子技能标签并由 VLA 输出双臂动作序列，实现吧台机械臂自主点餐与递送。",
      outcome:
        "相关成果：第一发明人发明专利 1 项（实质审查中）；软件著作权 2 项（MAGX Bot 智能茶歇机器人系统、多智能体联合搜救仿真系统）。",
    },
    detailedPoints: [],
  },
];

export const englishExperience: ExperienceItem[] = [
  {
    ...experience[0],
    period: "Jul 2026 — Present",
    organization: "Shanghai AI Laboratory",
    role: "Research Intern · Physical Intelligence Team",
    logoAlt: "Shanghai AI Laboratory logo",
    media: {
      ...experience[0].media,
      captions: "/videos/sagevla-a2-overview.en.vtt",
      caption: "SageVLA-A2 · Model Overview",
    },
    detailedPoints: [
      {
        title: "Core R&D for SageVLA-A2 (InternVLA-A2)",
        body: "Addressing the reliance of existing VLAs and WAMs on short-horizon single-modality motor supervision, task-specific SFT, and fragmented multimodal modules that hinder zero-shot generalization, served as a core contributor responsible for the architecture and training design of the open-source model SageVLA-A2 (InternVLA-A2). Built on Qwen3.5-4B and an 825M flow-matching action expert, it unifies up to 32 frames of visual history, structured Memory/Scene/Subtask text reasoning, future images, and discrete actions in one token space under bidirectional FDM/IDM dynamics, with optional reasoning or direct low-latency execution (128.6 ms).",
        secondaryBody:
          "Contributed to simulation benchmarks and real-robot evaluation/deployment on ARX-ACONE, ARX-LIFT2, and the unseen Wuji dexterous hand: a single pretrained checkpoint achieves 80.7% zero-shot success on novel real-robot tasks (+39.8pp vs. π0.5 trained on the same data), 93.3% online failure recovery via visual history, 83.3% fine-tuned average across cable untangling, MOF reaction setup, and dexterous bottle uncapping, 58.7% (#1) on RoboDojo Memory, and 76.7% on X2Real Mobile.",
      },
      {
        title: "18,000-Hour Embodied Pre-training & Data Pipeline",
        body: "Led development of the 18,000+ hour cross-embodiment trajectory and 3M multimodal QA pre-training data pipeline—covering gripper-boundary segmentation, VLM structured reasoning annotation, rule-based quality checks, and generative synthesis of egocentric human demonstration videos—paired with single-stage multi-objective loss balancing, Muon/AdamW, and FSDP2 for stable large-scale long-sequence pre-training.",
      },
      {
        title: "InternVLA-A1.5 Post-Training & Real-Robot Validation",
        body: "Handled downstream post-training adaptation, multi-benchmark simulation evaluation, and key ablations around VLM + VQA and Foresight Tokens world-dynamics distillation, as well as dual-arm real-robot deployment (ARX AC One / Lift2) and 13-step chemistry manipulation demos, achieving 76.3% average success on real-robot compositional generalization (+18.4pp over π0.5).",
      },
    ],
  },
  {
    ...experience[1],
    period: "Mar 2025 — Dec 2025",
    organization: "Shanghai MagX AI Technology Co., Ltd.",
    role: "Embodied AI Algorithm Intern",
    media: {
      ...experience[1].media,
      captions: "/videos/boundless-large-model-overview.en.vtt",
      caption: "Multimodal Dual-Arm Collaboration System · Project Demo",
    },
    project: {
      title: "Multimodal Dual-Arm “Brain–Cerebellum” Collaboration System",
      body: "Built an end-to-end dual-arm collaboration pipeline over ROS, HTTP, and multiprocessing for intelligent office tea-break ordering and delivery, connecting speech interaction, task parsing, shelf grasping, tabletop tidying, and execution feedback. Integrated Whisper ASR and SGLang-served LLM services with prompt engineering to parse spoken requests into structured JSON orders, paired with a hierarchical VLM + VLA (“Brain–Cerebellum”) controller that decomposes orders into atomic sub-skills and dual-arm action trajectories.",
      outcome:
        "Outputs: 1 first-inventor patent application (under substantive examination) and 2 software copyright registrations (MAGX Bot Smart Tea-Break Robot System & Multi-Agent Joint Search-and-Rescue Simulation System).",
    },
  },
];

export const education: EducationItem[] = [
  {
    period: "2024.09 — 2027.03（预计）",
    school: "同济大学",
    detail: "电子与信息工程学院 · 电子信息硕士",
    advisor: "导师：宋井宽教授（国家杰青）",
    honors: "专业排名 2 / 320（前 1%）· 研究生国家奖学金",
    logo: "/logos/tongji.png",
    logoAlt: "同济大学校徽",
  },
  {
    period: "2020.09 — 2024.06",
    school: "南京航空航天大学",
    detail: "自动化学院 · 自动化学士 · 卓越计划",
    honors: "专业排名 11 / 204（前 6%）",
    logo: "/logos/nuaa.jpg",
    logoAlt: "南京航空航天大学校徽",
  },
];

export const englishEducation: EducationItem[] = [
  {
    ...education[0],
    period: "Sep 2024 — Mar 2027 (Expected)",
    school: "Tongji University",
    detail: "College of Electronic and Information Engineering · M.Eng. in Electronic Information",
    advisor: "Advisor: Prof. Jingkuan Song",
    honors: "Rank 2 / 320 (Top 1%) · National Scholarship",
    logoAlt: "Tongji University emblem",
  },
  {
    ...education[1],
    period: "Sep 2020 — Jun 2024",
    school: "Nanjing University of Aeronautics and Astronautics",
    detail: "College of Automation Engineering · B.Eng. in Automation · Excellence Program",
    honors: "Rank 11 / 204 (Top 6%)",
    logoAlt: "Nanjing University of Aeronautics and Astronautics emblem",
  },
];

export const awards: AwardItem[] = [
  {
    year: "2026",
    title: "CVPR 2026 GigaBrain Challenge · RoboChallenge Track",
    badge: "队长",
    event: "CVPR 2026 Workshop · Real-Robot Online Benchmark (Table30 V2)",
    summary:
      "面向真实机器人通用操控策略的全在线评测，要求以单一模型完成 20+ 类多样化真机任务。带领 MagicBot 团队基于自研 WSA₁ 在全球 300+ 支高校与产业队伍中获总榜第 4、高校团队第 1（前五中唯一高校，前三为小米、极豪科技、生数科技，第 5 为地平线）。",
    stats: [
      { label: "全球总榜", value: "第 4 / 300+" },
      { label: "高校团队", value: "第 1" },
      { label: "真机任务", value: "20+" },
    ],
    linkLabel: "查看官方榜单",
    href: "https://robochallenge.ai/competition/cvpr",
  },
  {
    year: "2026",
    title: "CVPR 2026 GigaBrain Challenge · RoboTwin Track",
    badge: "队长",
    event: "CVPR 2026 Workshop · Multi-Embodiment Simulation Track",
    summary:
      "面向 VLA 模型的多本体双臂协作仿真泛化评测，覆盖 50+ 个任务与 5 类机器人平台。带领团队凭借 WSA₁ 模型取得全球第 3 名，官方得分 89.3。",
    stats: [
      { label: "全球排名", value: "第 3 名" },
      { label: "官方得分", value: "89.3" },
      { label: "评测规模", value: "50+ 任务" },
    ],
    linkLabel: "查看官方榜单",
    href: "https://huggingface.co/spaces/open-gigaai/CVPR-2026-RoboTwin-Track-LeaderBoard/blob/main/results.json",
  },
  {
    year: "2026",
    title: "2025–2026 学年研究生国家奖学金 · 同济大学优秀学生",
    badge: "国家级荣誉",
    event: "同济大学电子与信息工程学院",
    summary:
      "研究生期间科研成果与学业表现突出，学院综合排名第 2 / 320（前 1%），获评研究生国家奖学金及同济大学优秀学生荣誉称号。",
    stats: [
      { label: "综合排名", value: "2 / 320" },
      { label: "专业前排", value: "前 1%" },
    ],
  },
  {
    year: "2025",
    title: "Global Wheat Full Semantic Segmentation Competition",
    badge: "队长",
    event: "ICCV 2025 CVPPA Workshop Challenge",
    summary:
      "聚焦复杂田间低标注条件下的小麦器官像素级全语义分割（1,096 张标注 + 52,078 张未标注图像）。带领团队在 142 支参赛者中获得全球第 2 名（测试集 mIoU 0.7099），成果整理为第一作者论文发表于 ICCV 2025 CVPPA Workshop。",
    stats: [
      { label: "全球排名", value: "第 2 / 142" },
      { label: "测试 mIoU", value: "0.7099" },
      { label: "论文发表", value: "ICCV CVPPA" },
    ],
    linkLabel: "查看论文",
    href: "https://arxiv.org/abs/2512.11874",
  },
];

export const englishAwards: AwardItem[] = [
  {
    year: "2026",
    title: "CVPR 2026 GigaBrain Challenge · RoboChallenge Track",
    badge: "Team Lead",
    event: "CVPR 2026 Workshop · Real-Robot Online Benchmark (Table30 V2)",
    summary:
      "Fully online real-robot benchmark requiring one policy to complete 20+ manipulation tasks. Led Team MagicBot with WSA₁ to 4th overall among 300+ academic and industry teams and 1st among university teams (the only university in the top 5).",
    stats: [
      { label: "Overall", value: "4th / 300+" },
      { label: "University Teams", value: "1st" },
      { label: "Real Tasks", value: "20+" },
    ],
    linkLabel: "Official leaderboard",
    href: awards[0].href,
  },
  {
    year: "2026",
    title: "CVPR 2026 GigaBrain Challenge · RoboTwin Track",
    badge: "Team Lead",
    event: "CVPR 2026 Workshop · Multi-Embodiment Simulation Track",
    summary:
      "Simulation generalization benchmark covering 50+ bimanual manipulation tasks across five robot embodiments. Led the team with WSA₁ to 3rd place globally with an official score of 89.3.",
    stats: [
      { label: "Placement", value: "3rd" },
      { label: "Official Score", value: "89.3" },
      { label: "Benchmark", value: "50+ Tasks" },
    ],
    linkLabel: "Official leaderboard",
    href: awards[1].href,
  },
  {
    year: "2026",
    title: "National Scholarship for Graduate Students · Tongji Outstanding Student",
    badge: "National Honor",
    event: "College of Electronic and Information Engineering, Tongji University",
    summary:
      "Ranked 2nd out of 320 graduate students (Top 1%) in the 2025–2026 academic year, awarded the National Scholarship for Graduate Students and the Tongji University Outstanding Student honor.",
    stats: [
      { label: "Overall Rank", value: "2 / 320" },
      { label: "Percentile", value: "Top 1%" },
    ],
  },
  {
    year: "2025",
    title: "Global Wheat Full Semantic Segmentation Competition",
    badge: "Team Lead",
    event: "ICCV 2025 CVPPA Workshop Challenge",
    summary:
      "Pixel-level wheat-organ semantic segmentation under limited annotations (1,096 labeled + 52,078 unlabeled field images). Led the team to 2nd place among 142 participants (0.7099 test mIoU), subsequently published as a first-author paper at ICCV 2025 CVPPA Workshop.",
    stats: [
      { label: "Placement", value: "2nd / 142" },
      { label: "Test mIoU", value: "0.7099" },
      { label: "Publication", value: "ICCV CVPPA" },
    ],
    linkLabel: "View paper",
    href: awards[3].href,
  },
];
