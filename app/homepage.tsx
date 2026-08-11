import Image from "next/image";
import HolographicTicket from "./holographic-ticket";
import ResearchAtlas from "./research-atlas";
import SectionNavLinks from "./section-nav-links";
import {
  awards,
  education,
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

function ExperienceVideo({ media }: { media: ExperienceMedia }) {
  return (
    <figure className="hybrid-experience-media">
      <video
        controls
        playsInline
        preload="metadata"
        poster={media.poster}
        aria-label={media.caption}
      >
        <source src={media.video} type="video/mp4" />
        <track
          default
          kind="captions"
          src={media.captions}
          srcLang="zh-CN"
          label="中文内容概览"
        />
        你的浏览器暂不支持视频播放，可
        <a href={media.video}>直接打开项目视频</a>。
      </video>
      <figcaption>
        <span>PROJECT VIDEO</span>
        <b>{media.caption}</b>
        <small>{media.duration}</small>
      </figcaption>
    </figure>
  );
}

export default function Homepage() {
  return (
    <main className="hybrid-site">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <a className="hybrid-skip" href="#hybrid-about">
        跳到主要内容
      </a>

      <div className="hybrid-grid">
        <aside className="hybrid-profile-column">
          <HolographicTicket className="hybrid-profile-card" label="个人资料">
            <div className="hybrid-card-code">
              <span>PROFILE / 01</span>
              <i aria-hidden="true" />
              <small className="hybrid-ticket-drag-hint" aria-hidden="true">DRAG ↔</small>
            </div>
            <div className="hybrid-photo">
              <Image
                src="/avatar.png"
                alt="江佳浩的个人照片"
                width={264}
                height={384}
                sizes="(max-width: 820px) 150px, 230px"
                priority
              />
            </div>

            <div className="hybrid-name">
              <h1>{profile.name}</h1>
              <p>{profile.englishName}</p>
            </div>
            <p className="hybrid-role">{profile.role}</p>
            <p className="hybrid-focus">{profile.focus}</p>

            <div className="hybrid-affiliation">
              <article>
                <small>CURRENT</small>
                <b>{profile.current}</b>
                <span>{profile.currentRole}</span>
              </article>
              <div className="hybrid-affiliation-meta">
                <article>
                  <small>LOCATION</small>
                  <b>{profile.location}</b>
                </article>
                <article>
                  <small>BIRTH</small>
                  <b>{profile.birthday}</b>
                </article>
              </div>
            </div>

            <div className="hybrid-contact-list" aria-label="联系方式和个人链接">
              <a href={`mailto:${profile.email}`}>
                <span>邮箱</span><b>{profile.email}</b>
              </a>
              <a href={profile.github} {...externalProps}>
                <span>GitHub</span><b>zaleni</b><Arrow />
              </a>
              <a href={profile.huggingFace} {...externalProps}>
                <span>Hugging Face</span><b>zaleni</b><Arrow />
              </a>
            </div>

          </HolographicTicket>

          <HolographicTicket className="hybrid-education-card" label="教育经历">
            <div className="hybrid-card-code">
              <span>EDUCATION / 02</span>
              <i aria-hidden="true" />
              <small className="hybrid-ticket-drag-hint" aria-hidden="true">DRAG ↔</small>
            </div>
            <div className="hybrid-focus-heading">
              <h2>教育经历</h2>
              <span>EDUCATION</span>
            </div>
            <div className="hybrid-side-education-list">
              {education.map((item) => (
                <article key={item.school}>
                  <div className="hybrid-school-logo">
                    <Image
                      src={item.logo}
                      alt={item.logoAlt}
                      width={56}
                      height={56}
                      sizes="44px"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      unoptimized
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

          <HolographicTicket className="hybrid-research-card" label="研究方向">
            <div className="hybrid-card-code">
              <span>RESEARCH / 03</span>
              <i aria-hidden="true" />
              <small className="hybrid-ticket-drag-hint" aria-hidden="true">DRAG ↔</small>
            </div>
            <div className="hybrid-focus-heading">
              <h2>研究方向</h2>
              <span>RESEARCH FOCUS</span>
            </div>
            <ol className="hybrid-focus-list">
              <li>
                <span>01</span>
                <div><b>VLA 基础模型</b><p>Generalist Policy · Cross-Embodiment · Robot Learning</p></div>
              </li>
              <li>
                <span>02</span>
                <div><b>WAM</b><p>2D / 3D Future Modeling · Continuous Action</p></div>
              </li>
              <li>
                <span>03</span>
                <div><b>大模型 Infra</b><p>Data Pipeline · Distributed Training · Optimizer</p></div>
              </li>
            </ol>
          </HolographicTicket>
        </aside>

        <div className="hybrid-content-column">
          <nav className="hybrid-nav" aria-label="页面导航">
            <a
              className="hybrid-nav-brand"
              href="#hybrid-about"
              aria-label="江佳浩，返回关于我"
            >
              <span className="hybrid-nav-mark" aria-hidden="true">
                <Image
                  src="/nuclear.png"
                  alt=""
                  width={40}
                  height={40}
                  sizes="40px"
                  priority
                />
              </span>
              <span className="hybrid-nav-brand-copy">
                <strong>江佳浩</strong>
                <small>PROFILE / 2026</small>
              </span>
            </a>
            <SectionNavLinks />
          </nav>

          <section className="hybrid-panel hybrid-about" id="hybrid-about">
            <PanelHeading index="01" title="关于我" english="ABOUT ME" />
            <div className="hybrid-about-layout">
              <div className="hybrid-about-copy">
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
              </div>

              <ResearchAtlas />
            </div>

          </section>

          <section className="hybrid-panel hybrid-publications" id="hybrid-publications">
            <PanelHeading
              index="02"
              title="论文与研究"
              english="PUBLICATIONS & RESEARCH"
            />
            <p className="hybrid-research-overview">{researchOverview}</p>

            <div className="hybrid-publication-list">
              {publications.map((publication, index) => (
                <article
                  className="hybrid-publication"
                  id={`paper-${publication.id}`}
                  key={publication.id}
                  tabIndex={-1}
                >
                  <div className={`hybrid-paper-media hybrid-paper-${publication.accent}`}>
                    {publication.image ? (
                      <Image
                        src={publication.image}
                        alt={publication.imageAlt}
                        width={320}
                        height={190}
                        sizes="(max-width: 680px) 100vw, 255px"
                      />
                    ) : (
                      <div className="hybrid-paper-placeholder">
                        <span>暂无公开 overview 图</span>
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
            <PanelHeading index="03" title="工作与实习经历" english="EXPERIENCE" />
            <div className="hybrid-experience-list">
              {experience.map((item, index) => (
                <article key={item.organization}>
                  <header className="hybrid-experience-heading">
                    <span>EXP / 0{index + 1}</span>
                    <div className="hybrid-experience-identity">
                      {item.logo && (
                        <span className="hybrid-experience-logo">
                          <Image
                            src={item.logo}
                            alt={item.logoAlt}
                            width={217}
                            height={128}
                            sizes="96px"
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
                      <ExperienceVideo media={item.media} />
                    </div>
                  ) : (
                    <div className="hybrid-experience-showcase">
                      <ExperienceVideo media={item.media} />
                      {item.project && (
                        <div className="hybrid-experience-story">
                          <span>PROJECT / 项目工作</span>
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
            <PanelHeading index="04" title="竞赛与荣誉" english="COMPETITIONS & AWARDS" />
            <div className="hybrid-awards-section">
              <div className="hybrid-award-list">
                {awards.map((award, index) => (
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

                    <dl className="hybrid-award-result-grid" aria-label={`${award.title} 成绩`}>
                      {award.stats.map((stat) => (
                        <div key={stat.label}>
                          <dt>{stat.label}</dt>
                          <dd>{stat.value}</dd>
                        </div>
                      ))}
                    </dl>

                    <div className="hybrid-award-narrative">
                      <div>
                        <span>赛事介绍</span>
                        <p>{award.competition}</p>
                      </div>
                      <div className="hybrid-award-participation">
                        <span>参赛表现</span>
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
              <span className="hybrid-contact-kicker">CONTACT / 联系</span>
              <h2>研究交流与合作</h2>
              <p>VLA / WAM 基础模型 · 大模型 Infra · Robot Learning</p>
            </div>

            <div className="hybrid-contact-actions">
              <a className="hybrid-contact-email" href={`mailto:${profile.email}`}>
                <small>EMAIL</small>
                <b>{profile.email}</b>
                <Arrow />
              </a>
              <nav aria-label="其他个人链接">
                <a href={profile.github} {...externalProps}>GitHub <Arrow /></a>
                <a href={profile.huggingFace} {...externalProps}>Hugging Face <Arrow /></a>
              </nav>
            </div>

            <i className="hybrid-contact-rings" aria-hidden="true" />
          </section>

          <footer className="hybrid-footer">
            <span>© 2026 Jiahao Jiang</span>
            <a href="#hybrid-about">返回顶部 ↑</a>
          </footer>
        </div>

      </div>
    </main>
  );
}
