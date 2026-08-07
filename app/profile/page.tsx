import Image from "next/image";
import Link from "next/link";
import {
  awards,
  capabilities,
  education,
  experience,
  profile,
  publications,
} from "../data";

export const dynamic = "force-static";

const externalProps = {
  target: "_blank",
  rel: "noreferrer",
};

const proofPoints = [
  { value: "第一作者", label: "WSA₁ · 3D 世界—空间—动作模型" },
  { value: "CVPR 2026", label: "MiVLA Findings · 第三作者" },
  { value: "高校第 1", label: "RoboChallenge · 100+ 支队伍" },
  { value: "前 6%", label: "南航自动化 · 11 / 204" },
];

const strengthNotes: Record<string, string> = {
  具身基础模型: "从空间世界建模到连续动作生成，参与通用 VLA 的架构设计、训练与评测。",
  训练系统: "覆盖预训练、分布式训练、多任务损失、优化器消融与吞吐显存分析。",
  数据工程: "整合多源具身数据，构建 VLM 自动标注、切分、清洗与训练格式转换流程。",
  机器人与评测: "具备仿真到真机的部署经验，能够完成系统集成、任务迭代与 Demo 构建。",
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="legacy-section-title">
      <p>{eyebrow}</p>
      <div>
        <h2>{title}</h2>
        {description && <span>{description}</span>}
      </div>
    </header>
  );
}

export default function ProfileVersion() {
  const selectedResearch = publications.slice(0, 4);

  return (
    <main className="legacy-site">
      <a className="legacy-skip" href="#legacy-intro">
        跳到主要内容
      </a>

      <header className="legacy-header">
        <div className="legacy-header-inner">
          <a className="legacy-mark" href="#legacy-intro" aria-label="返回本页顶部">
            <b>JJ</b>
            <span>PROFILE · 2026</span>
          </a>
          <nav className="legacy-nav" aria-label="履历版页面导航">
            <a href="#legacy-strengths">能力</a>
            <a href="#legacy-experience">经历</a>
            <a href="#legacy-research">研究</a>
            <a href="#legacy-education">教育与荣誉</a>
            <a href="#legacy-contact">联系</a>
          </nav>
          <Link className="legacy-back" href="/">
            返回学术版 <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>

      <div className="legacy-shell">
        <section className="legacy-hero" id="legacy-intro">
          <div className="legacy-hero-copy">
            <p className="legacy-status">
              <i aria-hidden="true" />
              同济大学硕士 · 上海人工智能实验室 Research Intern
            </p>

            <div className="legacy-name-block">
              <p>JIAHAO JIANG</p>
              <h1>{profile.name}</h1>
            </div>

            <div className="legacy-role-line">
              <strong>{profile.role}</strong>
              <span>{profile.focus}</span>
            </div>

            <p className="legacy-lead">
              聚焦具身基础模型、空间世界建模与规模化训练，具备从数据、模型研发、
              分布式训练到仿真与真机部署的端到端经验。
            </p>

            <div className="legacy-focus" aria-label="关注方向">
              <b>关注方向</b>
              <span>具身基础模型</span>
              <span>Vision-Language-Action</span>
              <span>2D / 3D 世界建模</span>
              <span>训练 Infra</span>
            </div>

            <div className="legacy-hero-actions">
              <a className="legacy-button legacy-button-primary" href="#legacy-research">
                查看代表工作 <span aria-hidden="true">↓</span>
              </a>
              <a className="legacy-button" href={`mailto:${profile.email}`}>
                邮件联系 <Arrow />
              </a>
            </div>

            <div className="legacy-meta-links">
              <a href={profile.github} {...externalProps}>GitHub <Arrow /></a>
              <a href={profile.huggingFace} {...externalProps}>Hugging Face <Arrow /></a>
              <span>{profile.location} · {profile.graduation}</span>
            </div>
          </div>

          <aside className="legacy-portrait-card" aria-label="个人履历速览">
            <div className="legacy-portrait-label">
              <span>PROFILE / 01</span>
              <i aria-hidden="true" />
            </div>
            <div className="legacy-portrait">
              <Image
                src="/avatar.png"
                alt="江佳浩的个人照片"
                width={264}
                height={384}
                sizes="(max-width: 760px) 74vw, 340px"
                priority
              />
              <span aria-hidden="true">EMBODIED · AI</span>
            </div>
            <div className="legacy-snapshot">
              <p>履历速览</p>
              <dl>
                <div><dt>当前</dt><dd>上海人工智能实验室</dd></div>
                <div><dt>教育</dt><dd>同济大学 · 电子信息硕士</dd></div>
                <div><dt>代表工作</dt><dd>WSA₁ · 第一作者 / 技术负责人</dd></div>
                <div><dt>能力闭环</dt><dd>预训练 → 评测 → 真机部署</dd></div>
              </dl>
            </div>
          </aside>
        </section>

        <section className="legacy-proof" aria-label="履历亮点">
          {proofPoints.map((point, index) => (
            <article key={point.label}>
              <span>0{index + 1}</span>
              <strong>{point.value}</strong>
              <p>{point.label}</p>
            </article>
          ))}
        </section>

        <section className="legacy-section" id="legacy-strengths">
          <SectionTitle
            eyebrow="CAPABILITIES / 核心能力"
            title="能做研究，也能把模型跑到机器人上"
            description="以真实项目为证据，呈现从模型到系统的完整能力链路。"
          />
          <div className="legacy-strength-grid">
            {capabilities.map((capability, index) => (
              <article key={capability.title}>
                <div>
                  <span>0{index + 1}</span>
                  <i aria-hidden="true" />
                </div>
                <h3>{capability.title}</h3>
                <p>{strengthNotes[capability.title]}</p>
                <ul>
                  {capability.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="legacy-section" id="legacy-experience">
          <SectionTitle
            eyebrow="EXPERIENCE / 工作与实习"
            title="从基础模型研发到机器人系统落地"
            description="职责与产出按时间展开，重点呈现承担的角色和完成的工作。"
          />
          <div className="legacy-timeline">
            {experience.map((item, index) => (
              <article key={item.organization}>
                <div className="legacy-time-marker">
                  <span>0{index + 1}</span>
                  <i aria-hidden="true" />
                </div>
                <time>{item.period}</time>
                <div className="legacy-experience-body">
                  <p>{item.role}</p>
                  <h3>{item.organization}</h3>
                  <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="legacy-section" id="legacy-research">
          <SectionTitle
            eyebrow="SELECTED WORK / 代表研究"
            title="用论文、开源与评测结果说明能力"
            description="研究问题、个人职责和可核验结果被放在同一张卡片中。"
          />
          <div className="legacy-research-grid">
            {selectedResearch.map((publication, index) => (
              <article
                className={`legacy-project ${index === 0 ? "legacy-project-featured" : ""}`}
                key={publication.id}
              >
                <div className="legacy-project-index">
                  <span>RESEARCH / 0{index + 1}</span>
                  <b>{publication.venue}</b>
                </div>
                <div className="legacy-project-main">
                  <div>
                    <p className="legacy-project-role">{publication.role}</p>
                    <h3>{publication.title}</h3>
                    <p className="legacy-project-summary">{publication.summary}</p>
                  </div>
                  <div className="legacy-project-evidence">
                    <p><b>本人负责：</b>{publication.contribution}</p>
                    <p><b>结果：</b>{publication.result}</p>
                  </div>
                </div>
                {publication.links.length > 0 && (
                  <div className="legacy-project-links">
                    {publication.links.map((link) => (
                      <a key={link.label} href={link.href} {...externalProps}>
                        {link.label} <Arrow />
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="legacy-section legacy-resume-section" id="legacy-education">
          <SectionTitle
            eyebrow="BACKGROUND / 教育与荣誉"
            title="教育背景与竞赛成绩"
          />
          <div className="legacy-resume-grid">
            <div className="legacy-education-list">
              <h3>教育经历</h3>
              {education.map((item) => (
                <article key={item.school}>
                  <time>{item.period}</time>
                  <div><h4>{item.school}</h4><p>{item.detail}</p><span>{item.note}</span></div>
                </article>
              ))}
            </div>
            <div className="legacy-award-list">
              <h3>竞赛荣誉</h3>
              {awards.map((award) => (
                <a key={award.title} href={award.href} {...externalProps}>
                  <span>{award.year}</span>
                  <div><h4>{award.title}</h4><p>{award.result}</p></div>
                  <Arrow />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="legacy-contact" id="legacy-contact">
          <div>
            <p>CONTACT / 求职与科研合作</p>
            <h2>一起探索更通用、<br />更可靠的具身智能。</h2>
          </div>
          <div className="legacy-contact-copy">
            <p>
              欢迎围绕具身基础模型、VLA、世界模型、训练系统与机器人学习交流，
              也欢迎联系具身智能与多模态算法相关机会。
            </p>
            <a href={`mailto:${profile.email}`}>{profile.email} <Arrow /></a>
            <div>
              <a href={profile.github} {...externalProps}>GitHub</a>
              <a href={profile.huggingFace} {...externalProps}>Hugging Face</a>
              <Link href="/">查看学术版主页</Link>
            </div>
          </div>
        </section>

        <footer className="legacy-footer">
          <span>© 2026 Jiahao Jiang</span>
          <span>PROFILE VERSION · FOR COMPARISON</span>
        </footer>
      </div>
    </main>
  );
}
