/* eslint-disable @next/next/no-img-element -- static export serves pre-sized assets; native images avoid a redundant client chunk. */
import HolographicTicket from "./holographic-ticket";
import type { Locale } from "./i18n";
import ResearchAtlas from "./research-atlas";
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
    "Robot learning",
    "Large-model infrastructure",
  ],
};

function Arrow() {
  return <span className="hybrid-arrow" aria-hidden="true">↗</span>;
}

function PanelHeading({
  index,
  title,
  english,
  note,
}: {
  index: string;
  title: string;
  english: string;
  note?: string;
}) {
  return (
    <header className="hybrid-panel-heading">
      <div>
        <b className="hybrid-panel-index" aria-hidden="true">{index}</b>
        <h2>{title}</h2>
        <small>{english}</small>
      </div>
      {note && <p>{note}</p>}
    </header>
  );
}

type ExperienceMedia = {
  video: string;
  poster: string;
  captions: string;
  caption: string;
  duration: string;
};

function ExperienceVideoLocalized({ media, locale }: { media: ExperienceMedia; locale: Locale }) {
  return (
    <figure className="hybrid-experience-media">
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
        <span>PROJECT VIDEO</span>
        <b>{media.caption}</b>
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
    <main className="hybrid-site" lang={isEnglish ? "en" : "zh-CN"} data-locale={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <a className="hybrid-skip" href="#hybrid-about">
        {isEnglish ? "Skip to main content" : "跳到主要内容"}
      </a>

      <div className="hybrid-grid">
        <aside className="hybrid-profile-column">
          <HolographicTicket className="hybrid-profile-card" label={isEnglish ? "Profile" : "个人资料"}>
            <div className="hybrid-card-code">
              <span>PROFILE / 01</span>
              <i aria-hidden="true" />
              <small className="hybrid-ticket-drag-hint" aria-hidden="true">DRAG ↔</small>
            </div>
            <div className="hybrid-photo">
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

            <div className="hybrid-name">
              <h1>{pageProfile.name}</h1>
              <p>{isEnglish ? profile.name : pageProfile.englishName}</p>
            </div>
            <p className="hybrid-role">{pageProfile.role}</p>
            <p className="hybrid-focus">{pageProfile.focus}</p>

            <div className="hybrid-affiliation">
              <article>
                <small>CURRENT</small>
                <b>{pageProfile.current}</b>
                <span>{pageProfile.currentRole}</span>
              </article>
              <div className="hybrid-affiliation-meta">
                <article>
                  <small>LOCATION</small>
                  <b>{pageProfile.location}</b>
                </article>
                <article>
                  <small>BIRTH</small>
                  <b>{isEnglish ? "Sep 10, 2001" : pageProfile.birthday}</b>
                </article>
              </div>
            </div>

            <div className="hybrid-contact-list" aria-label={isEnglish ? "Contact details and profile links" : "联系方式和个人链接"}>
              <a href={`mailto:${pageProfile.email}`}>
                <span>{isEnglish ? "Email" : "邮箱"}</span><b>{pageProfile.email}</b>
              </a>
              <a href={pageProfile.github} {...externalProps}>
                <span>GitHub</span><b>zaleni</b><Arrow />
              </a>
              <a href={pageProfile.huggingFace} {...externalProps}>
                <span>Hugging Face</span><b>zaleni</b><Arrow />
              </a>
            </div>

          </HolographicTicket>

          <HolographicTicket className="hybrid-education-card" label={isEnglish ? "Education" : "教育经历"}>
            <div className="hybrid-card-code">
              <span>EDUCATION / 02</span>
              <i aria-hidden="true" />
              <small className="hybrid-ticket-drag-hint" aria-hidden="true">DRAG ↔</small>
            </div>
            <div className="hybrid-focus-heading">
              <h2>{isEnglish ? "Education" : "教育经历"}</h2>
              <span>EDUCATION</span>
            </div>
            <div className="hybrid-side-education-list">
              {pageEducation.map((item) => (
                <article key={item.school}>
                  <div className="hybrid-school-logo">
                    <img
                      src={item.logo}
                      alt={item.logoAlt}
                      width={56}
                      height={56}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="hybrid-education-copy">
                    <time>{item.period}</time>
                    <h3>{item.school}</h3>
                    <p>{item.detail}</p>
                    {item.note && <span>{item.note}</span>}
                  </div>
                </article>
              ))}
            </div>
          </HolographicTicket>

          <HolographicTicket className="hybrid-research-card" label={isEnglish ? "Research focus" : "研究方向"}>
            <div className="hybrid-card-code">
              <span>RESEARCH / 03</span>
              <i aria-hidden="true" />
              <small className="hybrid-ticket-drag-hint" aria-hidden="true">DRAG ↔</small>
            </div>
            <div className="hybrid-focus-heading">
              <h2>{isEnglish ? "Research Focus" : "研究方向"}</h2>
              <span>RESEARCH FOCUS</span>
            </div>
            <ol className="hybrid-focus-list">
              <li>
                <span>01</span>
                <div><b>{isEnglish ? "VLA Foundation Models" : "VLA 基础模型"}</b><p>Generalist Policies · Cross-Embodiment Transfer · Robot Learning</p></div>
              </li>
              <li>
                <span>02</span>
                <div><b>{isEnglish ? "World-Action Models" : "WAM"}</b><p>2D / 3D Future Modeling · Continuous Action Generation</p></div>
              </li>
              <li>
                <span>03</span>
                <div><b>{isEnglish ? "Training & Deployment Infrastructure" : "大模型 Infra"}</b><p>Data Pipelines · Distributed Training · Optimizer Research</p></div>
              </li>
            </ol>
          </HolographicTicket>
        </aside>

        <div className="hybrid-content-column">
          <nav className="hybrid-nav" aria-label={isEnglish ? "Page navigation" : "页面导航"}>
            <a
              className="hybrid-nav-brand"
              href="#hybrid-about"
              aria-label={isEnglish ? "Jiahao Jiang — back to About" : "江佳浩，返回关于我"}
            >
              <span className="hybrid-nav-mark" aria-hidden="true">
                <img
                  src="/nuclear.png"
                  alt=""
                  width={40}
                  height={40}
                  decoding="async"
                />
              </span>
              <span className="hybrid-nav-brand-copy">
                <strong>{isEnglish ? "Jiahao Jiang" : "江佳浩"}</strong>
                <small>PROFILE / 2026</small>
              </span>
            </a>
            <SectionNavLinks locale={locale} />
          </nav>

          <section className="hybrid-panel hybrid-about" id="hybrid-about">
            <PanelHeading index="01" title={isEnglish ? "About Me" : "关于我"} english="ABOUT ME" />
            <div className="hybrid-about-layout">
              <div className="hybrid-about-copy">
                {isEnglish ? (
                  <>
                    <p>
                      I am currently a master&apos;s student at <strong>Tongji University</strong>, advised by Prof. <a className="hybrid-person-link" href="https://cs.tongji.edu.cn/info/1061/3722.htm" {...externalProps}>Jingkuan Song</a>, and expect to graduate in March 2027. I am also a research intern at <strong>Shanghai AI Laboratory</strong>, under the mentorship of <a className="hybrid-person-link" href="https://mahaoxiang822.github.io/" {...externalProps}>Haoxiang Ma</a>.
                    </p>
                    <p>
                      My research focuses on <strong>vision-language-action models</strong>, <strong>World-Action Models</strong>, and training infrastructure for large-scale foundation models. I am particularly interested in jointly modeling world dynamics and action generation, as well as improving generalization across tasks, environments, and robot embodiments. My work spans Mixture-of-Transformers architectures, large-scale pre-training, embodied-data pipelines, distributed training, and evaluation and deployment in simulation and on real robots.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      我目前是<strong>同济大学</strong>硕士研究生，师从
                      <a className="hybrid-person-link" href="https://cs.tongji.edu.cn/info/1061/3722.htm" {...externalProps}>宋井宽</a>
                      教授，27年毕业；同时在<strong>上海人工智能实验室</strong><strong className="hybrid-lab-label">（AI Lab）</strong>
                      进行科研实习，mentor 为
                      <a className="hybrid-person-link" href="https://mahaoxiang822.github.io/" {...externalProps}>马浩翔</a>
                      研究员。
                    </p>
                    <p>
                      我的研究聚焦<strong>VLA / WAM 基础模型</strong>与<strong>大模型 Infra</strong>，
                      重点探索 world dynamics 与 action generation 的联合建模，以及模型在不同任务、
                      场景和机器人本体间的泛化。相关工作覆盖 MoT 模型架构、大规模预训练、embodied data
                      pipeline、distributed training，以及仿真 / 真机评测与部署。
                    </p>
                  </>
                )}
              </div>

              <ResearchAtlas locale={locale} />
            </div>

          </section>

          <section className="hybrid-panel hybrid-publications" id="hybrid-publications">
            <PanelHeading
              index="02"
              title={isEnglish ? "Publications & Research" : "论文与研究"}
              english="PUBLICATIONS & RESEARCH"
            />
            <p className="hybrid-research-overview">{pageResearchOverview}</p>

            <div className="hybrid-publication-list">
              {pagePublications.map((publication, index) => (
                <article
                  className="hybrid-publication"
                  id={`paper-${publication.id}`}
                  key={publication.id}
                  tabIndex={-1}
                >
                  <div className={`hybrid-paper-media hybrid-paper-${publication.accent}`}>
                    {publication.image ? (
                      <img
                        src={publication.image}
                        alt={publication.imageAlt}
                        width={320}
                        height={190}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="hybrid-paper-placeholder">
                        <span>{isEnglish ? "No public overview figure" : "暂无公开 overview 图"}</span>
                        <small>TEXT-ONLY PUBLICATION ENTRY</small>
                      </div>
                    )}
                    <b aria-hidden="true">0{index + 1}</b>
                  </div>

                  <div className="hybrid-paper-body">
                    <div className="hybrid-paper-meta">
                      <span>{publication.venue}</span>
                    </div>
                    <h3>{publication.title}</h3>
                    <p className="hybrid-authors">
                      {publication.authorsBefore}
                      <strong>{publication.self}</strong>
                      {publication.authorsAfter}
                    </p>
                    <div className="hybrid-paper-description">
                      {publication.description.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    {publication.links.length > 0 && (
                      <div className="hybrid-paper-links">
                        {publication.links.map((link) => (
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

          <section className="hybrid-panel" id="hybrid-experience">
            <PanelHeading index="03" title={isEnglish ? "Experience" : "工作与实习经历"} english="EXPERIENCE" />
            <div className="hybrid-experience-list">
              {pageExperience.map((item, index) => (
                <article key={item.organization}>
                  <header className="hybrid-experience-heading">
                    <span>EXP / 0{index + 1}</span>
                    <div className="hybrid-experience-identity">
                      {item.logo && (
                        <span className="hybrid-experience-logo">
                          <img
                            src={item.logo}
                            alt={item.logoAlt}
                            width={217}
                            height={128}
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
                    <div className="hybrid-experience-lead">
                      <div className="hybrid-experience-lead-copy">
                        <small>01</small>
                        <div>
                          <span>PRIMARY WORK</span>
                          <h4>{item.detailedPoints[0].title}</h4>
                          <p>{item.detailedPoints[0].body}</p>
                        </div>
                      </div>
                      <ExperienceVideoLocalized media={item.media} locale={locale} />
                    </div>
                  ) : (
                    <div className="hybrid-experience-showcase">
                      <ExperienceVideoLocalized media={item.media} locale={locale} />
                      {item.project && (
                        <div className="hybrid-experience-story">
                          <span>{isEnglish ? "PROJECT WORK" : "PROJECT / 项目工作"}</span>
                          <h4>{item.project.title}</h4>
                          <p>{item.project.body}</p>
                          <p className="hybrid-experience-outcome">{item.project.outcome}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {item.detailedPoints.length > (index === 0 ? 1 : 0) && (
                    <ol className="hybrid-experience-grid">
                      {item.detailedPoints.slice(index === 0 ? 1 : 0).map((point, pointIndex) => (
                        <li key={point.title}>
                          <small>0{pointIndex + (index === 0 ? 2 : 1)}</small>
                          <div>
                            <b>{point.title}</b>
                            <p>{point.body}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="hybrid-panel" id="hybrid-awards">
            <PanelHeading index="04" title={isEnglish ? "Competitions & Awards" : "竞赛与荣誉"} english="COMPETITIONS & AWARDS" />
            <div className="hybrid-awards-section">
              <div className="hybrid-award-list">
                {pageAwards.map((award, index) => (
                  <article
                    className={index === 0 ? "hybrid-award-item featured" : "hybrid-award-item"}
                    key={award.title}
                  >
                    <header className="hybrid-award-heading">
                      <div>
                        <h3>{award.title}</h3>
                        <p>{award.event}</p>
                      </div>
                      <time>{award.year}</time>
                    </header>

                    <dl className="hybrid-award-result-grid" aria-label={`${award.title} ${isEnglish ? "results" : "成绩"}`}>
                      {award.stats.map((stat) => (
                        <div key={stat.label}>
                          <dt>{stat.label}</dt>
                          <dd>{stat.value}</dd>
                        </div>
                      ))}
                    </dl>

                    <div className="hybrid-award-narrative">
                      <div>
                        <span>{isEnglish ? "COMPETITION OVERVIEW" : "赛事介绍"}</span>
                        <p>{award.competition}</p>
                      </div>
                      <div className="hybrid-award-participation">
                        <span>{isEnglish ? "TEAM RESULT" : "参赛表现"}</span>
                        <p>{award.achievement}</p>
                      </div>
                    </div>

                    <footer className="hybrid-award-footer">
                      <a href={award.href} {...externalProps}>
                        {award.linkLabel} <Arrow />
                      </a>
                    </footer>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="hybrid-contact" id="hybrid-contact">
            <div className="hybrid-contact-copy">
              <span className="hybrid-contact-kicker">{isEnglish ? "CONTACT" : "CONTACT / 联系"}</span>
              <h2>{isEnglish ? "Research Discussions & Collaboration" : "研究交流与合作"}</h2>
              <p>{isEnglish ? "VLA & World-Action Models · Training Infrastructure · Robot Learning" : "VLA / WAM 基础模型 · 大模型 Infra · Robot Learning"}</p>
            </div>

            <div className="hybrid-contact-actions">
              <a className="hybrid-contact-email" href={`mailto:${pageProfile.email}`}>
                <small>EMAIL</small>
                <b>{pageProfile.email}</b>
                <Arrow />
              </a>
              <nav aria-label={isEnglish ? "Other profile links" : "其他个人链接"}>
                <a href={pageProfile.github} {...externalProps}>GitHub <Arrow /></a>
                <a href={pageProfile.huggingFace} {...externalProps}>Hugging Face <Arrow /></a>
              </nav>
            </div>

            <i className="hybrid-contact-rings" aria-hidden="true">
              <i />
            </i>
          </section>

          <footer className="hybrid-footer">
            <span>© 2026 Jiahao Jiang</span>
            <a href="#hybrid-about">{isEnglish ? "Back to top ↑" : "返回顶部 ↑"}</a>
          </footer>
        </div>

      </div>
    </main>
  );
}
