import assert from "node:assert/strict";
import { access, readFile, stat } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const output = new URL("../dist/client/", import.meta.url);

test("exports the final academic homepage at the site root", async () => {
  const html = await readFile(new URL("index.html", output), "utf8");

  assert.match(html, /<html lang="zh-CN">/);
  assert.match(html, /<title>江佳浩｜具身智能算法研究<\/title>/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /https:\/\/zaleni\.github\.io\//);
  assert.match(html, /\/nuclear\.png/);
  assert.match(html, /\/og-art\.png/);
  assert.match(html, /关于我/);
  assert.match(html, /我目前是<strong>同济大学<\/strong>硕士研究生/);
  assert.match(html, /27年毕业/);
  assert.match(html, /mentor 为/);
  assert.doesNotMatch(html, /预计 2027 年毕业|研究员指导/);
  assert.match(html, /class="hybrid-person-link"[^>]*>宋井宽<\/a>/);
  assert.match(html, /class="hybrid-person-link"[^>]*>马浩翔<\/a>/);
  assert.doesNotMatch(html, /hybrid-inline-phrase|hybrid-org-phrase/);
  assert.match(html, /上海人工智能实验室<\/strong><strong class="hybrid-lab-label">（AI Lab）/);
  assert.doesNotMatch(html, /<wbr/);
  assert.match(html, /上海人工智能实验室/);
  assert.match(html, /（AI Lab）/);
  assert.match(html, /world dynamics 与 action generation 的联合建模/);
  assert.match(html, /RESEARCH CONSTELLATION \/ 2026/);
  assert.match(html, /AUTO 03S · 点击即停/);
  assert.match(html, /EMBODIED/);
  assert.match(html, /INTELLIGENCE/);
  assert.match(html, /在行动前，先推演世界/);
  assert.match(html, /选择研究方向/);
  assert.match(html, /aria-pressed="true"/);
  assert.match(html, /href="#paper-wsa1"/);
  assert.match(html, /hybrid-panel-index[^>]*>01</);
  assert.match(html, /<h2>论文与研究<\/h2>/);
  assert.match(html, /<h2>工作与实习经历<\/h2>/);
  assert.match(html, /论文与研究/);
  assert.match(html, /工作与实习经历/);
  assert.match(html, /2026\.07 — 至今/);
  assert.match(html, /2025\.03 — 2025\.12/);
  assert.match(html, /竞赛与荣誉/);
  assert.match(html, /研究交流与合作/);

  assert.match(html, /WSA₁: a 3D-Centric World-Spatial-Action Model/);
  assert.match(html, /id="paper-wsa1"/);
  assert.match(html, /id="paper-internvla"/);
  assert.match(html, /id="paper-quantization"/);
  assert.match(html, /id="paper-wsa1"[^>]*tabindex="-1"/);
  assert.match(html, /InternVLA-A1\.5/);
  assert.match(html, /针对低比特 Transformer 的无约束训练后量化/);
  assert.match(html, /CFQuant/);
  assert.match(html, /Qwen3-8B 在 W4\/A4 下的六项零样本平均准确率达 67\.21%/);
  assert.match(html, /Pseudo-Label Refinement for Robust Wheat Head Segmentation/);
  assert.match(html, /src="\/papers\/cfquant\.png"/);

  assert.match(html, /InternVLA-A 系列基础模型研发/);
  assert.match(html, /Research Intern · 物理智能中心 · 具身智能算法 · A1 Group/);
  assert.match(html, /AdamW \/ Muon 混合优化/);
  assert.match(html, /FSDP2 分布式训练/);
  assert.match(html, /图像生成和视频生成模型/);
  assert.match(html, /人机 In-Context Learning 数据对/);
  assert.match(html, /InternVLA-A1\.5 论文共同作者/);
  assert.match(html, /src="\/videos\/a1_5\.mp4"/);
  assert.match(html, /src="\/videos\/boundless-large-model\.mp4"/);
  assert.match(html, /<video[^>]*preload="none"/);
  assert.doesNotMatch(html, /<video[^>]*preload="metadata"/);
  assert.match(html, /kind="captions"/);
  assert.match(html, /100\+ 支队伍中获得总榜第 4/);
  assert.match(html, /专业排名 11 \/ 204 · 前 6%/);

  assert.match(html, /class="hybrid-skip"/);
  assert.match(html, /class="hybrid-nav-brand"/);
  assert.match(html, /class="hybrid-nav-mark"/);
  assert.match(html, /src="\/nuclear\.png"/);
  assert.match(html, /src="\/logos\/tongji\.png"/);
  assert.match(html, /src="\/logos\/nuaa\.jpg"/);
  assert.doesNotMatch(html, /src="https:\/\/(?:xxgk\.tongji\.edu\.cn|nuaa\.edu\.cn)/);
  assert.match(html, /PROFILE \/ 2026/);
  assert.match(html, /aria-current="location"/);
  assert.match(html, /class="hybrid-language-switch"/);
  assert.match(html, /class="hybrid-language-switch"[\s\S]*class="hybrid-nav-links"/);
  assert.match(html, /href="\/en\/#hybrid-about"/);
  assert.match(html, /hrefLang="en"|hreflang="en"/i);
  assert.match(html, />CN<\/a>/);
  assert.match(html, />EN<\/a>/);
  assert.match(html, /aria-current="page"[^>]*>CN<\/a>/);
  assert.doesNotMatch(html, />JJ</);
  assert.match(html, /data-holographic-ticket="true"/);
  assert.match(html, /DRAG ↔/);
  assert.match(html, /hybrid-ticket-hole-outline/);
  assert.match(html, /class="hybrid-contact-email"/);
  assert.match(html, /aria-label="其他个人链接"/);
  assert.match(html, /https:\/\/github\.com\/zaleni/);
  assert.match(html, /https:\/\/huggingface\.co\/zaleni/);

  assert.doesNotMatch(html, /暂无公开 overview 图/);
  assert.doesNotMatch(html, /招聘速览|能力闭环|如果你正在寻找/);
  assert.doesNotMatch(html, /个人贡献|结果与验证/);
  assert.doesNotMatch(html, /182-6009-6233|zalen1|推免/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|Building your site/);
});

test("exports a fully localized English homepage", async () => {
  const html = await readFile(new URL("en/index.html", output), "utf8");

  assert.match(html, /<html lang="en">/);
  assert.match(html, /<title>Jiahao Jiang \| Embodied AI Research<\/title>/);
  assert.match(html, /lang="en" data-locale="en"/);
  assert.match(html, /rel="canonical" href="https:\/\/zaleni\.github\.io\/en\/"/);
  assert.match(html, /hrefLang="zh-CN" href="https:\/\/zaleni\.github\.io"/i);
  assert.match(html, /hrefLang="en" href="https:\/\/zaleni\.github\.io\/en\/"/i);
  assert.match(html, /Skip to main content/);
  assert.match(html, /About Me/);
  assert.match(html, /Publications &amp; Research|Publications & Research/);
  assert.match(html, /I am currently a master(?:&#x27;|')s student at/);
  assert.match(html, /Physical Intelligence Center/);
  assert.match(html, /Embodied AI Algorithms · A1 Group/);
  assert.match(html, /AdamW\/Muon hybrid optimizer/);
  assert.match(html, /FSDP2 distributed training/);
  assert.match(html, /image- and video-generation models/);
  assert.match(html, /human-robot in-context learning data/);
  assert.match(html, /co-author of the InternVLA-A1\.5 paper/);
  assert.match(html, /Reason about the world before acting/);
  assert.match(html, /AUTO · 3S · CLICK TO PAUSE/);
  assert.match(html, /Constraint-free Post-training Quantization for Low-bit Transformer/);
  assert.match(html, /67\.21% average zero-shot accuracy across six tasks/);
  assert.match(html, /Jul 2026 — Present/);
  assert.match(html, /Competitions &amp; Awards|Competitions & Awards/);
  assert.match(html, /Research Discussions &amp; Collaboration|Research Discussions & Collaboration/);
  assert.match(html, /src="\/videos\/a1_5-overview\.en\.vtt"/);
  assert.match(html, /srcLang="en"|srclang="en"/i);
  assert.match(html, /href="\/#hybrid-about"/);
  assert.match(html, /aria-current="page"[^>]*>EN<\/a>/);
  assert.doesNotMatch(html, /工作与实习经历|竞赛与荣誉|研究交流与合作|中文内容概览/);
});

test("ships optimized public media and responsive accessibility styles", async () => {
  const [css, atlasSource, ticketSource, navSource, a15Video, boundlessVideo, nuclearIcon, a15Poster, boundlessPoster] = await Promise.all([
    readFile(new URL("app/homepage.css", root), "utf8"),
    readFile(new URL("app/research-atlas.tsx", root), "utf8"),
    readFile(new URL("app/holographic-ticket.tsx", root), "utf8"),
    readFile(new URL("app/section-nav-links.tsx", root), "utf8"),
    stat(new URL("videos/a1_5.mp4", output)),
    stat(new URL("videos/boundless-large-model.mp4", output)),
    stat(new URL("nuclear.png", output)),
    stat(new URL("videos/a1_5-poster.jpg", output)),
    stat(new URL("videos/boundless-large-model-poster.jpg", output)),
  ]);

  await Promise.all([
    access(new URL("avatar.png", output)),
    access(new URL("og.png", output)),
    access(new URL("og-art.png", output)),
    access(new URL("icon.png", output)),
    access(new URL("nuclear.png", output)),
    access(new URL("papers/wsa.png", output)),
    access(new URL("papers/mivla.png", output)),
    access(new URL("papers/internvla.png", output)),
    access(new URL("papers/cfquant.png", output)),
    access(new URL("papers/wheat.png", output)),
    access(new URL("logos/shanghai-ai-lab.webp", output)),
    access(new URL("logos/tongji.png", output)),
    access(new URL("logos/nuaa.jpg", output)),
    access(new URL("videos/a1_5-poster.jpg", output)),
    access(new URL("videos/boundless-large-model-poster.jpg", output)),
    access(new URL("videos/a1_5-overview.zh-CN.vtt", output)),
    access(new URL("videos/boundless-large-model-overview.zh-CN.vtt", output)),
    access(new URL("videos/a1_5-overview.en.vtt", output)),
    access(new URL("videos/boundless-large-model-overview.en.vtt", output)),
    access(new URL(".nojekyll", output)),
  ]);

  assert.ok(a15Video.size > 20_000_000);
  assert.ok(boundlessVideo.size > 12_000_000);
  assert.ok(nuclearIcon.size < 100_000);
  assert.ok(a15Poster.size < 120_000);
  assert.ok(boundlessPoster.size < 80_000);
  assert.doesNotMatch(css, /backdrop-filter/);
  assert.doesNotMatch(css, /\.hybrid-site::before\s*\{[^}]*mix-blend-mode/s);
  assert.match(css, /\.hybrid-grid/);
  assert.match(css, /\.hybrid-nav-brand/);
  assert.match(css, /\.hybrid-nav-mark img/);
  assert.match(css, /\.hybrid-nav-links a small/);
  assert.match(css, /\.hybrid-about-copy \.hybrid-person-link\s*\{[^}]*color:\s*var\(--hybrid-red-text\)/s);
  assert.doesNotMatch(css, /\.hybrid-inline-phrase/);
  assert.match(css, /\.hybrid-lab-label\s*\{[^}]*display:\s*inline-block[^}]*white-space:\s*nowrap/s);
  assert.match(css, /\.hybrid-nav-links a\[aria-current="location"\]/);
  assert.match(css, /\.hybrid-language-switch/);
  assert.match(css, /\.hybrid-language-switch a\[aria-current="page"\]/);
  assert.doesNotMatch(css, /\.hybrid-site:has\(#hybrid-publications:target\)/);
  assert.match(css, /\.hybrid-photo\s*\{[^}]*width:\s*min\(100%, 150px\)/s);
  assert.match(css, /\.hybrid-skip/);
  assert.match(css, /\.hybrid-research-atlas/);
  assert.match(css, /\.hybrid-atlas-constellation/);
  assert.match(css, /\.hybrid-atlas-detail/);
  assert.match(css, /\.hybrid-publication:target/);
  assert.match(css, /@keyframes hybrid-atlas-reveal/);
  assert.match(css, /@keyframes hybrid-atlas-trace/);
  assert.match(css, /@keyframes hybrid-atlas-node-pulse/);
  assert.match(css, /@keyframes hybrid-atlas-arrow-cue/);
  assert.match(css, /@keyframes hybrid-contact-ring-sweep/);
  assert.match(css, /@property --contact-pulse-radius/);
  assert.match(css, /\.hybrid-contact-rings > i\s*\{[^}]*animation:\s*hybrid-contact-ring-sweep/s);
  assert.match(css, /\.hybrid-atlas-link-infra\s*\{[^}]*width:\s*45%[^}]*rotate\(58deg\)/s);
  assert.match(css, /\.hybrid-panel-index/);
  assert.match(css, /--ticket-notch-y:\s*42px/);
  assert.match(css, /--ticket-foil:\s*linear-gradient/);
  assert.match(css, /-webkit-mask:\s*radial-gradient/s);
  assert.match(css, /--ticket-notch-size:\s*10px/);
  assert.match(css, /circle 9px at 13\.5px 100%/);
  assert.match(css, /0 0 \/ 27px 100% repeat-x/);
  assert.match(css, /\.hybrid-ticket-hole-outline/);
  assert.match(css, /var\(--hybrid-line-strong\) 9\.15px 10px/);
  assert.doesNotMatch(css, /bottom \/ 100% 1px no-repeat/);
  assert.match(css, /data-dragging="true"/);
  assert.match(css, /\.hybrid-ticket-foil/);
  assert.match(css, /\.hybrid-card-code i\s*\{[^}]*flex:\s*0 0 52px[^}]*repeating-linear-gradient/s);
  assert.match(css, /\.hybrid-card-code::after\s*\{[^}]*rgba\(29, 30, 27, \.46\) 0 7px/s);
  assert.match(css, /\.hybrid-profile-card:focus-within::before/);
  assert.match(css, /\.hybrid-panel-heading h2\s*\{[^}]*font-size:\s*clamp\(29px, 2\.8vw, 34px\)/s);
  assert.match(css, /\.hybrid-experience-heading time\s*\{[^}]*color:\s*var\(--item-accent\)[^}]*font:\s*700 clamp\(15px, 1\.2vw, 17px\)/s);
  assert.match(css, /\.hybrid-award-item:nth-child\(3\)\s*\{[^}]*rgba\(236, 203, 84, \.09\)[^}]*rgba\(255, 248, 219, \.28\)/s);
  assert.match(css, /font-variant-numeric:\s*tabular-nums/);
  assert.match(css, /--hybrid-red-text: #b63a2c/);
  assert.match(css, /scroll-margin-top: 88px/);
  assert.match(css, /@media \(hover: hover\) and \(pointer: fine\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media \(max-width: 1080px\)/);
  assert.match(css, /@media \(max-width: 680px\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /animation-duration: \.001ms !important/);
  assert.match(css, /\.hybrid-contact\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\) minmax\(300px, 310px\)/s);
  assert.match(css, /\.hybrid-contact-actions\s*\{[^}]*width:\s*min\(100%, 310px\)/s);
  assert.match(atlasSource, /useEffect/);
  assert.match(atlasSource, /useState<ResearchFieldId>\("wam"\)/);
  assert.match(atlasSource, /window\.setInterval/);
  assert.match(atlasSource, /3_000/);
  assert.match(atlasSource, /MANUAL · 已暂停/);
  assert.match(atlasSource, /prefers-reduced-motion: reduce/);
  assert.match(atlasSource, /onClick=\{\(\) => selectField\(field\.id\)\}/);
  assert.match(atlasSource, /setHasInteracted\(true\)/);
  assert.match(atlasSource, /setIsHovered\(true\)/);
  assert.match(atlasSource, /aria-pressed=\{activeField\.id === field\.id\}/);
  assert.match(atlasSource, /#paper-internvla/);
  assert.match(atlasSource, /#paper-quantization/);
  assert.match(ticketSource, /setPointerCapture/);
  assert.match(ticketSource, /--ticket-spectrum-x/);
  assert.match(ticketSource, /--ticket-rotate-y/);
  assert.match(ticketSource, /HOVER_ROTATE_X = 2/);
  assert.match(ticketSource, /HOVER_ROTATE_Y = 2/);
  assert.doesNotMatch(ticketSource, /--ticket-glare-/);
  assert.doesNotMatch(css, /\.hybrid-ticket-foil\s*\{[^}]*radial-gradient/s);
  assert.match(css, /\.hybrid-ticket-foil\s*\{[^}]*opacity:\s*\.34/s);
  assert.doesNotMatch(css, /hover:not\(\[data-dragging="true"\]\) \.hybrid-ticket-foil/);
  assert.match(ticketSource, /DRAG_LIMIT = 24/);
  assert.match(ticketSource, /DRAG_ROTATE_X = 3\.5/);
  assert.match(ticketSource, /DRAG_ROTATE_Y = 4\.5/);
  assert.match(ticketSource, /setHoverTransform\(pointer\.ticket, pointerPosition\)/);
  assert.match(ticketSource, /window\.requestAnimationFrame/);
  assert.match(ticketSource, /window\.cancelAnimationFrame/);
  assert.match(ticketSource, /closest\("\.hybrid-card-code"\)/);
  assert.match(ticketSource, /prefers-reduced-motion: reduce/);
  assert.match(ticketSource, /event\.pointerType !== "mouse"/);
  assert.match(navSource, /window\.requestAnimationFrame/);
  assert.match(navSource, /addEventListener\("scroll", scheduleUpdate, \{ passive: true \}\)/);
  assert.match(navSource, /removeEventListener\("scroll", scheduleUpdate\)/);
  assert.match(navSource, /addEventListener\("hashchange", scheduleUpdate\)/);
  assert.match(navSource, /addEventListener\("pageshow", scheduleUpdate\)/);
  assert.match(navSource, /aria-current=\{isActive \? "location" : undefined\}/);
  assert.match(navSource, /hrefLang=\{targetLocale === "zh" \? "zh-CN" : "en"\}/);
  assert.match(navSource, /aria-current=\{locale === targetLocale \? "page" : undefined\}/);
});

test("keeps only the production route and is configured for GitHub Pages", async () => {
  const [workflow, nextConfig, gitignore, packageJson, aliasScript, sitemap, robots] = await Promise.all([
    readFile(new URL(".github/workflows/deploy-pages.yml", root), "utf8"),
    readFile(new URL("next.config.ts", root), "utf8"),
    readFile(new URL(".gitignore", root), "utf8"),
    readFile(new URL("package.json", root), "utf8"),
    readFile(new URL("scripts/create-static-aliases.mjs", root), "utf8"),
    readFile(new URL("sitemap.xml", output), "utf8"),
    readFile(new URL("robots.txt", output), "utf8"),
  ]);

  await assert.rejects(access(new URL("hybrid.html", output)), { code: "ENOENT" });
  await assert.rejects(access(new URL("profile.html", output)), { code: "ENOENT" });

  assert.match(workflow, /actions\/upload-pages-artifact@v5/);
  assert.match(workflow, /actions\/deploy-pages@v4/);
  assert.match(workflow, /run: npm ci/);
  assert.match(workflow, /run: npm run lint/);
  assert.match(workflow, /run: node --test tests\/rendered-html\.test\.mjs/);
  assert.match(workflow, /path: \.\/dist\/client/);
  assert.match(workflow, /include-hidden-files: true/);
  assert.match(nextConfig, /output: "export"/);
  assert.match(nextConfig, /unoptimized: true/);
  assert.match(gitignore, /\/\.pnpm-store\//);
  assert.match(gitignore, /pnpm-lock\.yaml/);
  assert.match(packageJson, /node scripts\/create-static-aliases\.mjs/);
  assert.match(aliasScript, /copyFile\(englishFile, new URL\("index\.html", englishDirectory\)\)/);
  assert.match(sitemap, /https:\/\/zaleni\.github\.io\//);
  assert.match(sitemap, /https:\/\/zaleni\.github\.io\/en\//);
  assert.match(robots, /Sitemap: https:\/\/zaleni\.github\.io\/sitemap\.xml/);
});
