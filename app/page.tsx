import Image from "next/image";
import {
  awards,
  capabilities,
  education,
  experience,
  news,
  profile,
  publications,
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
    "World models",
    "Robot learning",
    "Distributed training",
  ],
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function CardHeading({ title, english }: { title: string; english: string }) {
  return (
    <div className="card-heading">
      <span>{title}</span>
      <small>{english}</small>
      <i />
    </div>
  );
}

export default function Home() {
  return (
    <main className="academic-site">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <a className="skip-link" href="#about">跳到主要内容</a>

      <div className="academic-grid">
        <aside className="profile-column">
          <section className="profile-panel" aria-label="个人资料">
            <div className="profile-photo">
              <Image
                src="/avatar.png"
                alt="江佳浩的个人照片"
                width={264}
                height={384}
                sizes="(max-width: 820px) 160px, 240px"
                priority
              />
            </div>

            <div className="profile-name">
              <h1>{profile.name}</h1>
              <p>{profile.englishName}</p>
            </div>

            <span className="profile-role">{profile.role}</span>
            <p className="profile-focus">{profile.focus}</p>

            <div className="profile-affiliation">
              <b>{profile.university}</b>
              <span>{profile.degree}</span>
              <small>{profile.graduation}</small>
            </div>

            <div className="profile-affiliation current">
              <b>{profile.current}</b>
              <span>{profile.currentRole}</span>
            </div>

            <div className="profile-links" aria-label="联系方式和个人链接">
              <a href={`mailto:${profile.email}`}>
                <span aria-hidden="true">✉</span>
                <span>{profile.email}</span>
              </a>
              <a href={profile.github} {...externalProps}>
                <span aria-hidden="true">⌘</span>
                <span>GitHub</span>
                <Arrow />
              </a>
              <a href={profile.huggingFace} {...externalProps}>
                <span aria-hidden="true">◎</span>
                <span>Hugging Face</span>
                <Arrow />
              </a>
              <a href="#publications">
                <span aria-hidden="true">▤</span>
                <span>论文与项目</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>

            <div className="research-tags" aria-label="研究关键词">
              <span>Embodied AI</span>
              <span>VLA</span>
              <span>World Models</span>
              <span>Training Infra</span>
            </div>
          </section>
        </aside>

        <div className="content-column">
          <nav className="tab-nav" aria-label="页面导航">
            <a className="active" href="#about">主页</a>
            <a href="#publications">论文</a>
            <a href="#experience">经历</a>
            <a href="#more">更多</a>
          </nav>

          <section className="content-card about-card" id="about">
            <CardHeading title="关于我" english="ABOUT ME" />
            <div className="about-copy">
              <p>
                我是同济大学电子信息硕士研究生（推免），导师为宋井宽教授。目前在
                <strong>上海人工智能实验室物理智能中心 A1 Group</strong>
                从事研究实习。本科毕业于南京航空航天大学自动化学院，专业排名前 6%。
              </p>
              <p>
                我的研究聚焦<strong>通用具身基础模型</strong>，主要关注 VLA、世界动作模型、
                2D/3D 未来建模与规模化训练系统。项目经历覆盖多源数据管线、模型架构、
                分布式训练、仿真评测以及真机部署。
              </p>
              <p>
                我希望构建能够理解指令、推演三维世界变化并可靠行动的机器人模型。
                欢迎围绕具身智能、机器人学习与大模型训练展开交流与合作，
                可通过 <a href={`mailto:${profile.email}`}>Email</a> 或
                <a href={profile.github} {...externalProps}> GitHub</a> 联系我。
              </p>
            </div>

          </section>

          <section className="content-card publications-card" id="publications">
            <CardHeading title="论文与研究" english="PUBLICATIONS & RESEARCH" />
            <div className="publication-list">
              {publications.map((publication) => (
                <article className="publication-item" key={publication.id}>
                  <div className={`publication-media ${publication.accent}`}>
                    {publication.image ? (
                      <Image
                        src={publication.image}
                        alt={publication.imageAlt}
                        width={320}
                        height={190}
                        sizes="(max-width: 640px) 100vw, 220px"
                      />
                    ) : (
                      <span>{publication.monogram}</span>
                    )}
                  </div>

                  <div className="publication-body">
                    <div className="publication-title-row">
                      <h3>{publication.title}</h3>
                      <span>{publication.role}</span>
                    </div>
                    <p className="publication-authors">
                      {publication.authorsBefore}<strong>{publication.self}</strong>{publication.authorsAfter}
                    </p>
                    <p className="publication-venue">{publication.venue}</p>
                    <p className="publication-summary">{publication.summary}</p>
                    <p className="publication-contribution">
                      <b>个人贡献：</b>{publication.contribution}
                    </p>
                    <p className="publication-result">{publication.result}</p>
                    {publication.links.length > 0 && (
                      <div className="publication-links">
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

          <section className="content-card experience-card" id="experience">
            <CardHeading title="工作与实习经历" english="EXPERIENCE" />
            <div className="experience-list">
              {experience.map((item) => (
                <article className="experience-item" key={item.organization}>
                  <time>{item.period}</time>
                  <div>
                    <h3>{item.organization}</h3>
                    <p>{item.role}</p>
                    <ul>
                      {item.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="content-card more-card" id="more">
            <CardHeading title="能力、教育与荣誉" english="BEYOND PUBLICATIONS" />

            <div className="more-block">
              <h3>专业能力</h3>
              <div className="capability-grid">
                {capabilities.map((capability) => (
                  <article key={capability.title}>
                    <h4>{capability.title}</h4>
                    <p>{capability.items.join(" · ")}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="more-block two-column-block">
              <div>
                <h3>教育经历</h3>
                <div className="education-list">
                  {education.map((item) => (
                    <article key={item.school}>
                      <time>{item.period}</time>
                      <h4>{item.school}</h4>
                      <p>{item.detail}</p>
                      <span>{item.note}</span>
                    </article>
                  ))}
                </div>
              </div>

              <div>
                <h3>竞赛与荣誉</h3>
                <div className="award-list">
                  {awards.map((award) => (
                    <a key={award.title} href={award.href} {...externalProps}>
                      <time>{award.year}</time>
                      <span>
                        <b>{award.title}</b>
                        <small>{award.result}</small>
                      </span>
                      <Arrow />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <footer className="site-footer">
            <p>© 2026 江佳浩 · Jiahao Jiang</p>
            <a href="#about">返回顶部 ↑</a>
          </footer>
        </div>

        <aside className="news-column">
          <section className="news-panel" aria-label="近期动态">
            <CardHeading title="近期动态" english="NEWS" />
            <div className="news-list">
              {news.map((item, index) => (
                <a key={`${item.date}-${item.title}`} href={item.href} {...externalProps}>
                  <div>
                    <time>{item.date}</time>
                    {index === 0 && <span>New</span>}
                  </div>
                  <p>{item.title}</p>
                  <small>{item.tag}</small>
                </a>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
