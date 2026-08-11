"use client";

import { useEffect, useState } from "react";

const researchFields = [
  {
    id: "wam",
    index: "01",
    short: "WAM",
    eyebrow: "WORLD–ACTION MODELING",
    title: "在行动前，先推演世界",
    description:
      "联合建模环境的未来演化与动作生成，让未来二维视觉和三维空间状态成为当前决策的训练信号。",
    tags: ["3D WORLD", "LATENT FORESIGHT"],
    paper: "查看 WSA₁",
    target: "#paper-wsa1",
  },
  {
    id: "vla",
    index: "02",
    short: "VLA",
    eyebrow: "GENERALIZABLE POLICY",
    title: "让理解最终落到行动",
    description:
      "以视觉、语言和机器人状态为条件学习连续动作策略，关注多任务控制、跨本体迁移与真实机器人验证。",
    tags: ["CROSS-EMBODIMENT", "ROBOT LEARNING"],
    paper: "查看 InternVLA-A1.5",
    target: "#paper-internvla",
  },
  {
    id: "infra",
    index: "03",
    short: "INFRA",
    eyebrow: "TRAIN & DEPLOY",
    title: "让基础模型真正跑起来",
    description:
      "围绕数据流水线、分布式训练、优化器与低比特部署，构建可复现、可扩展、可高效推理的模型系统。",
    tags: ["TRAINING SYSTEMS", "LOW-BIT PTQ"],
    paper: "查看 CFQuant",
    target: "#paper-quantization",
  },
] as const;

type ResearchFieldId = (typeof researchFields)[number]["id"];

export default function ResearchAtlas() {
  const [activeId, setActiveId] = useState<ResearchFieldId>("wam");
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const activeField = researchFields.find((field) => field.id === activeId) ?? researchFields[0];
  const statusLabel = hasInteracted
    ? "MANUAL · 已暂停"
    : isHovered
      ? "PAUSED / HOVER"
      : "AUTO 03S · 点击即停";

  useEffect(() => {
    if (
      hasInteracted
      || isHovered
      || window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveId((currentId) => {
        const currentIndex = researchFields.findIndex((field) => field.id === currentId);
        return researchFields[(currentIndex + 1) % researchFields.length].id;
      });
    }, 3_000);

    return () => window.clearInterval(interval);
  }, [hasInteracted, isHovered]);

  const selectField = (fieldId: ResearchFieldId) => {
    setHasInteracted(true);
    setActiveId(fieldId);
  };

  const focusRepresentativeWork = () => {
    requestAnimationFrame(() => {
      document.querySelector<HTMLElement>(activeField.target)?.focus({ preventScroll: true });
    });
  };

  return (
    <section
      className="hybrid-research-atlas"
      data-active={activeField.id}
      aria-labelledby="research-atlas-title"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasInteracted(true)}
    >
      <header className="hybrid-atlas-head">
        <span id="research-atlas-title">RESEARCH CONSTELLATION / 2026</span>
        <b><i aria-hidden="true" /> {statusLabel}</b>
      </header>

      <div className="hybrid-atlas-body">
        <div className="hybrid-atlas-constellation" role="group" aria-label="选择研究方向">
          <div className="hybrid-atlas-links" aria-hidden="true">
            <i className="hybrid-atlas-link hybrid-atlas-link-wam" />
            <i className="hybrid-atlas-link hybrid-atlas-link-vla" />
            <i className="hybrid-atlas-link hybrid-atlas-link-infra" />
          </div>

          <strong className="hybrid-atlas-core" aria-hidden="true">
            <small>EMBODIED</small>
            INTELLIGENCE
          </strong>

          {researchFields.map((field) => (
            <button
              key={field.id}
              className={`hybrid-atlas-node hybrid-atlas-node-${field.id}`}
              type="button"
              aria-pressed={activeField.id === field.id}
              aria-controls="research-atlas-detail"
              onClick={() => selectField(field.id)}
            >
              <small>{field.index}</small>
              <span>{field.short}</span>
              <i className="hybrid-atlas-node-arrow" aria-hidden="true">↗</i>
            </button>
          ))}
        </div>

        <article
          key={activeField.id}
          id="research-atlas-detail"
          className="hybrid-atlas-detail"
          aria-live={hasInteracted ? "polite" : "off"}
        >
          <span className="hybrid-atlas-index" aria-hidden="true">{activeField.index}</span>
          <small>{activeField.eyebrow}</small>
          <h3>{activeField.title}</h3>
          <p>{activeField.description}</p>
          <ul aria-label="研究关键词">
            {activeField.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <a href={activeField.target} onClick={focusRepresentativeWork}>
            {activeField.paper} <span aria-hidden="true">↓</span>
          </a>
        </article>
      </div>

      <footer className="hybrid-atlas-foot" aria-hidden="true">
        <span>OBSERVATION</span><i /><span>WORLD MODEL</span><i /><span>ACTION</span>
      </footer>
    </section>
  );
}
