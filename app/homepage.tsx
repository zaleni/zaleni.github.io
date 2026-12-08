/* eslint-disable @next/next/no-img-element -- static export serves pre-sized assets; native images avoid a redundant client chunk. */
import CopyEmailButton from "./copy-email-button";
import type { Locale } from "./i18n";
import PaperFigure from "./paper-figure";
import SectionNavLinks from "./section-nav-links";
import {
  awards,
  education,
  englishAwards,
  englishEducation,
  englishExperience,
  englishProfile,
  englishPublications,
  englishResearchOverview,
  experience,
  profile,
  publications,
  researchOverview,
  type ExperienceMedia,
} from "./data";

const externalProps = {
  target: "_blank",
  rel: "noreferrer",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.englishName,
  alternateName: profile.name,
  url: "https://zaleni.github.io/",
  email: `mailto:${profile.email}`,
  sameAs: [profile.github, profile.huggingFace],
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Tongji University",
  },
  worksFor: {
    "@type": "Organization",
    name: "Shanghai Artificial Intelligence Laboratory",
  },
  knowsAbout: [
    "Embodied artificial intelligence",
    "Vision-language-action models",
    "World-action models",
    "Unified autoregressive reasoning",
    "Large-scale embodied pre-training",
    "Robot learning",
  ],
};

function Arrow() {
  return <span className="ed-arrow" aria-hidden="true">↗</span>;
}

function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <header className="ed-section-head">
      <h2>{title}</h2>
      <span>{subtitle}</span>
    </header>
  );
}

function ExperienceVideo({ media, locale }: { media: ExperienceMedia; locale: Locale }) {
  return (
    <figure className="ed-video-card">
      <video
        controls
        playsInline
        preload="none"
        poster={media.poster}
        aria-label={media.caption}
      >
        <source src={media.video} type="video/mp4" />
        <track
          default
          kind="captions"
          src={media.captions}
          srcLang={locale === "zh" ? "zh-CN" : "en"}
          label={locale === "zh" ? "中文内容概览" : "English overview captions"}
        />
        {locale === "zh" ? "你的浏览器暂不支持视频播放，可" : "Your browser does not support HTML video. "}
        <a href={media.video}>
          {locale === "zh" ? "直接打开项目视频" : "Open the project video directly"}
        </a>
        {locale === "zh" ? "。" : "."}
      </video>
      <figcaption>
        <span>{media.caption}</span>
        <small>{media.duration}</small>
      </figcaption>
    </figure>
  );
}

export default function Homepage({ locale = "zh" }: { locale?: Locale }) {
  const isEnglish = locale === "en";
  const pageProfile = isEnglish ? englishProfile : profile;
  const pagePublications = isEnglish ? englishPublications : publications;
  const pageExperience = isEnglish ? englishExperience : experience;
  const pageEducation = isEnglish ? englishEducation : education;
  const pageAwards = isEnglish ? englishAwards : awards;
  const pageResearchOverview = isEnglish ? englishResearchOverview : researchOverview;

  return (
    <main className="ed-site" lang={isEnglish ? "en" : "zh-CN"} data-locale={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <a className="ed-skip" href="#about">
        {isEnglish ? "Skip to main content" : "跳到主要内容"}
      </a>

      <div className="ed-shell">
        <aside className="ed-sidebar">
          <section className="ed-card ed-profile-card" aria-label={isEnglish ? "Profile" : "个人资料"}>
            <div className="ed-profile-header">
              <div className="ed-avatar">
                <img
                  src="/avatar.png"
                  alt={isEnglish ? "Portrait of Jiahao Jiang" : "江佳浩的个人照片"}
                  width={264}
                  height={384}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>

              <div className="ed-identity">
                <div className="ed-name-group">
                  <h1>{pageProfile.name}</h1>
                  <p>{isEnglish ? profile.name : pageProfile.englishName}</p>
                </div>
                <p className="ed-role">{pageProfile.role}</p>
                <div className="ed-focus">
                  {pageProfile.focusLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </div>
              </div>
            </div>

            <dl className="ed-meta-list">
              <div>
                <dt>{isEnglish ? "Current" : "当前"}</dt>
                <dd>
                  <strong>{pageProfile.current}</strong>
                  {pageProfile.currentRoleLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>{isEnglish ? "Affiliation" : "院校"}</dt>
                <dd>
                  <strong>{pageProfile.university}</strong>
                  {pageProfile.degreeLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>{isEnglish ? "Location" : "地点"}</dt>
                <dd>
                  <strong>{pageProfile.location}</strong>
                </dd>
              </div>
            </dl>

            <div className="ed-contact-links" aria-label={isEnglish ? "Contact details and profile links" : "联系方式与个人主页链接"}>
              <div className="ed-email-row">
                <a href={`mailto:${pageProfile.email}`}>
                  <span>{isEnglish ? "Email" : "邮箱"}</span>
                  <b>{pageProfile.email}</b>
                </a>
                <CopyEmailButton email={pageProfile.email} locale={locale} />
              </div>
              <a className="ed-link-row" href={pageProfile.github} {...externalProps}>
                <span>GitHub</span>
                <b>zaleni</b>
                <Arrow />
              </a>
              <a className="ed-link-row" href={pageProfile.huggingFace} {...externalProps}>
                <span>Hugging Face</span>
                <b>zaleni</b>
                <Arrow />
              </a>
            </div>
          </section>

          <section className="ed-card ed-education-card" aria-label={isEnglish ? "Education" : "教育经历"}>
            <div className="ed-side-head">
              <h2>{isEnglish ? "Education" : "教育经历"}</h2>
              <span>{isEnglish ? "ACADEMIC" : "EDUCATION"}</span>
            </div>

            <div className="ed-edu-list">
              {pageEducation.map((item) => (
                <article className="ed-edu-item" key={item.school}>
                  <div className="ed-school-logo">
                    <img
                      src={item.logo}
                      alt={item.logoAlt}
                      width={44}
                      height={44}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="ed-edu-copy">
                    <time>{item.period}</time>
                    <h3>{item.school}</h3>
                    <p>{item.detail}</p>
                    {item.advisor && <p className="ed-edu-advisor">{item.advisor}</p>}
                    <p className="ed-edu-honors">{item.honors}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </aside>

        <div className="ed-main">
          <nav className="ed-nav" aria-label={isEnglish ? "Page navigation" : "页面导航"}>
            <a
              className="ed-nav-brand"
              href="#about"
              aria-label={isEnglish ? "Jiahao Jiang — back to About" : "江佳浩，返回关于我"}
            >
              <strong>{isEnglish ? "Jiahao Jiang" : "江佳浩"}</strong>
              <span>Embodied AI</span>
            </a>
            <SectionNavLinks locale={locale} />
          </nav>

          <section className="ed-panel" id="about">
            <SectionHeading
              title={isEnglish ? "About Me" : "关于我"}
              subtitle={isEnglish ? "INTRODUCTION" : "ABOUT ME"}
            />

            <div className="ed-about-copy">
              {isEnglish ? (
                <>
                  <p>
                    I am a master&apos;s student in Electronic Information at{" "}
                    <strong>Tongji University</strong>, advised by Prof.{" "}
                    <a className="ed-inline-link" href="https://cs.tongji.edu.cn/info/1061/3722.htm" {...externalProps}>
                      Jingkuan Song
                    </a>
                    , and expect to graduate in March 2027. I am currently a research intern in the{" "}
                    <strong>Physical Intelligence Team, Shanghai AI Laboratory</strong>, mentored by{" "}
                    <a className="ed-inline-link" href="https://mahaoxiang822.github.io/" {...externalProps}>
                      Haoxiang Ma
                    </a>
                    .
                  </p>
                  <p>
                    My research focuses on <strong>generalist embodied AI algorithms</strong>,{" "}
                    <strong>VLA / World–Action foundation models</strong>, and{" "}
                    <strong>large-scale embodied pre-training and data</strong>. I explore bidirectional 3D
                    world–action modeling, unified autoregressive reasoning over long visual histories, and
                    cross-embodiment generalization—spanning architecture design, 18K-hour multi-source data
                    pipelines, large-scale pre-training, and real-robot deployment.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    我是<strong>同济大学</strong>电子与信息工程学院硕士研究生，师从
                    <a className="ed-inline-link" href="https://cs.tongji.edu.cn/info/1061/3722.htm" {...externalProps}>
                      宋井宽
                    </a>
                    教授，预计 2027 年 3 月毕业；目前在<strong>上海人工智能实验室</strong>物理智能中心（Physical Intelligence Team）开展科研实习，指导老师为
                    <a className="ed-inline-link" href="https://mahaoxiang822.github.io/" {...externalProps}>
                      马浩翔
                    </a>
                    研究员。
                  </p>
                  <p>
                    我的研究聚焦于<strong>通用具身智能算法</strong>、<strong>VLA / WAM 基础模型</strong>以及<strong>大规模具身预训练与数据</strong>，
                    重点探索三维物理世界动态与动作生成的双向联合建模、长序列统一自回归推理，以及跨任务、跨场景与跨机器人本体的泛化能力。相关工作覆盖统一自回归与
                    MoT 架构设计、万小时级多源具身数据构建、大规模预训练与后训练，以及多本体仿真评测与真机闭环部署。
                  </p>
                </>
              )}
            </div>
          </section>

          <section className="ed-panel" id="publications">
            <SectionHeading
              title={isEnglish ? "Publications & Research" : "论文与研究"}
              subtitle={isEnglish ? "SELECTED WORK" : "PUBLICATIONS"}
            />
            <p className="ed-lead">{pageResearchOverview}</p>

            <div className="ed-pub-list">
              {pagePublications.map((pub) => (
                <article
                  className="ed-pub"
                  id={`paper-${pub.id}`}
                  key={pub.id}
                  tabIndex={-1}
                >
                  <PaperFigure
                    src={pub.image}
                    alt={pub.imageAlt}
                    title={pub.title}
                    locale={locale}
                  />

                  <div className="ed-pub-body">
                    <div className="ed-pub-badges">
                      <span className="ed-venue-tag">{pub.venue}</span>
                      {pub.roleTag && <span className="ed-role-tag">{pub.roleTag}</span>}
                      {pub.secondaryMeta && <span className="ed-meta-note">{pub.secondaryMeta}</span>}
                    </div>

                    <h3>{pub.title}</h3>

                    <p className="ed-authors">
                      {pub.authorsBefore}
                      <strong>{pub.self}</strong>
                      {pub.authorsAfter}
                      {pub.authorNote && <span className="ed-author-note"> ({pub.authorNote})</span>}
                    </p>

                    <p className="ed-pub-summary">{pub.summary}</p>

                    {pub.highlights.length > 0 && (
                      <ul className="ed-pub-highlights" aria-label={isEnglish ? "Key results" : "核心指标"}>
                        {pub.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}

                    {pub.links.length > 0 && (
                      <div className="ed-pub-links">
                        {pub.links.map((link) => (
                          <a key={link.label} href={link.href} {...externalProps}>
                            {link.label} <Arrow />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="ed-panel" id="experience">
            <SectionHeading
              title={isEnglish ? "Experience" : "工作与实习经历"}
              subtitle={isEnglish ? "RESEARCH & ENGINEERING" : "EXPERIENCE"}
            />

            <div className="ed-exp-list">
              {pageExperience.map((item, index) => (
                <article className="ed-exp-item" key={item.organization}>
                  <header className="ed-exp-header">
                    <div className="ed-exp-identity">
                      {item.logo && (
                        <span className="ed-exp-logo">
                          <img
                            src={item.logo}
                            alt={item.logoAlt}
                            width={140}
                            height={82}
                            loading="lazy"
                            decoding="async"
                          />
                        </span>
                      )}
                      <div>
                        <h3>{item.organization}</h3>
                        <p>{item.role}</p>
                      </div>
                    </div>
                    <time>{item.period}</time>
                  </header>

                  {index === 0 ? (
                    <>
                      <div className="ed-exp-lead">
                        <div className="ed-exp-lead-copy">
                          <h4>{item.detailedPoints[0].title}</h4>
                          <p>{item.detailedPoints[0].body}</p>
                          {item.detailedPoints[0].secondaryBody && (
                            <p>{item.detailedPoints[0].secondaryBody}</p>
                          )}
                        </div>
                        <ExperienceVideo media={item.media} locale={locale} />
                      </div>

                      <div className="ed-exp-grid">
                        {item.detailedPoints.slice(1).map((point) => (
                          <div className="ed-exp-subitem" key={point.title}>
                            <h4>{point.title}</h4>
                            <p>{point.body}</p>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="ed-exp-showcase">
                      <ExperienceVideo media={item.media} locale={locale} />
                      {item.project && (
                        <div className="ed-exp-story">
                          <h4>{item.project.title}</h4>
                          <p>{item.project.body}</p>
                          <p className="ed-exp-outcome">{item.project.outcome}</p>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="ed-panel" id="awards">
            <SectionHeading
              title={isEnglish ? "Honors & Competitions" : "竞赛与荣誉"}
              subtitle={isEnglish ? "AWARDS" : "HONORS & COMPETITIONS"}
            />

            <div className="ed-award-list">
              {pageAwards.map((award) => (
                <article className="ed-award-item" key={award.title}>
                  <header className="ed-award-head">
                    <div>
                      <div className="ed-award-title-row">
                        <h3>{award.title}</h3>
                        {award.badge && <span className="ed-award-badge">{award.badge}</span>}
                      </div>
                      <p className="ed-award-event">{award.event}</p>
                    </div>
                    <time>{award.year}</time>
                  </header>

                  <dl className="ed-award-stats" aria-label={`${award.title} ${isEnglish ? "highlights" : "成绩亮点"}`}>
                    {award.stats.map((stat) => (
                      <div key={stat.label}>
                        <dt>{stat.label}</dt>
                        <dd>{stat.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="ed-award-summary">{award.summary}</p>

                  {award.href && award.linkLabel && (
                    <div className="ed-award-footer">
                      <a href={award.href} {...externalProps}>
                        {award.linkLabel} <Arrow />
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="ed-contact-card" id="contact">
            <div className="ed-contact-copy">
              <span>{isEnglish ? "CONTACT" : "联系交流"}</span>
              <h2>{isEnglish ? "Research Discussions & Collaboration" : "研究交流与合作"}</h2>
              <p>
                {isEnglish
                  ? "Open to discussions on VLA / World–Action Models, large-scale embodied pre-training and data, and real-robot deployment."
                  : "欢迎就 VLA / WAM 具身基础模型、大规模具身预训练与数据、真机部署等方向交流合作。"}
              </p>
            </div>

            <div className="ed-contact-actions">
              <div className="ed-contact-email-box">
                <a href={`mailto:${pageProfile.email}`}>
                  <small>EMAIL</small>
                  <b>{pageProfile.email}</b>
                </a>
                <CopyEmailButton email={pageProfile.email} locale={locale} />
              </div>
              <nav aria-label={isEnglish ? "External profiles" : "其他个人链接"}>
                <a href={pageProfile.github} {...externalProps}>
                  GitHub <Arrow />
                </a>
                <a href={pageProfile.huggingFace} {...externalProps}>
                  Hugging Face <Arrow />
                </a>
              </nav>
            </div>
          </section>

          <footer className="ed-footer">
            <span>
              © 2026 Jiahao Jiang · {isEnglish ? "Updated Dec 2026" : "更新于 2026 年 12 月"}
            </span>
            <a href="#about">{isEnglish ? "Back to top ↑" : "返回顶部 ↑"}</a>
          </footer>
        </div>
      </div>
    </main>
  );
}
