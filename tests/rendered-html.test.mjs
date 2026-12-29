import assert from "node:assert/strict";
import { access, readFile, stat } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const output = new URL("../dist/client/", import.meta.url);

test("exports the refined Chinese academic homepage at the site root", async () => {
  const html = await readFile(new URL("index.html", output), "utf8");

  assert.match(html, /<html lang="zh-CN">/);
  assert.match(html, /<title>江佳浩｜具身智能算法研究<\/title>/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /https:\/\/zaleni\.github\.io\//);
  assert.match(html, /\/og-art\.png/);
  assert.match(html, /关于我/);
  assert.match(html, /预计 2027 年 3 月毕业/);
  assert.match(html, /宋井宽/);
  assert.match(html, /马浩翔/);
  assert.match(html, /专业排名 2 \/ 320（前 1%）· 研究生国家奖学金 · 同济大学优秀学生/);
  assert.match(html, /专业排名 11 \/ 204（前 6%）/);

  assert.match(html, /<h2>论文与研究<\/h2>/);
  assert.match(html, /<h2>工作与实习经历<\/h2>/);
  assert.match(html, /<h2>竞赛与荣誉<\/h2>/);
  assert.match(html, /研究交流与合作/);

  assert.match(html, /WSA₁: A 3D-Centric World-Spatial-Action Model/);
  assert.match(html, /<span class="ed-venue-tag">ICLR 2027<\/span>/);
  assert.doesNotMatch(html, /ICLR 2027 Under Review/);
  assert.match(html, /已开源 · GitHub 500\+ Stars/);
  assert.match(html, /93\.3%/);
  assert.match(html, /80\.5%/);
  assert.match(html, /id="paper-wsa1"/);
  assert.match(html, /SageVLA-A2: Zero-Shot Instruction Following with Unified Autoregressive Reasoning/);
  assert.match(html, /https:\/\/arxiv\.org\/abs\/2612\.06090/);
  assert.match(html, /https:\/\/sage-physicalai\.github\.io\/sagevla-a2\//);
  assert.match(html, /https:\/\/github\.com\/Sage-PhysicalAI\/SageVLA-A-series/);
  assert.match(html, /https:\/\/huggingface\.co\/collections\/InternRobotics\/sagevla-a2/);
  assert.match(html, /src="\/papers\/sagevla-a2\.png"/);
  assert.match(html, /id="paper-sagevla-a2"/);
  assert.match(html, /InternVLA-A1\.5/);
  assert.match(html, /ICRA 2027 Under Review/);
  assert.match(html, /https:\/\/huggingface\.co\/collections\/InternRobotics\/internvla-a15/);
  assert.match(html, /MiVLA/);
  assert.match(html, /CVPR 2026 Findings/);
  assert.match(html, /针对低比特 Transformer 的无约束训练后量化/);
  assert.match(html, /CCF-A 中文 \/ T1/);
  assert.match(html, /src="\/papers\/cfquant\.png"/);
  assert.match(html, /Pseudo-Label Refinement for Robust Wheat Head Segmentation/);

  assert.match(html, /SageVLA-A2 统一自回归具身基座研发/);
  assert.match(html, /Physical Intelligence Team/);
  assert.match(html, /18,000\+ 小时/);
  assert.match(html, /Muon \/ AdamW/);
  assert.match(html, /FSDP2/);
  assert.match(html, /SGLang/);
  assert.match(html, /软件著作权 2 项/);
  assert.match(html, /2026\.07 — 2026\.12/);
  assert.doesNotMatch(html, /2026\.07 — 至今/);
  assert.match(html, /2025\.03 — 2025\.12/);
  assert.match(html, /src="\/videos\/sagevla-a2\.mp4"/);
  assert.match(html, /src="\/videos\/boundless-large-model\.mp4"/);
  assert.match(html, /<video[^>]*preload="none"/);
  assert.doesNotMatch(html, /<video[^>]*preload="metadata"/);
  assert.match(html, /kind="captions"/);

  assert.match(html, /第 4 \/ 300\+/);
  assert.match(html, /研究生国家奖学金/);
  assert.match(html, /class="ed-skip"/);
  assert.match(html, /class="ed-nav-brand"/);
  assert.match(html, /class="ed-lang-switch"/);
  assert.match(html, /href="\/en\/#about"/);
  assert.match(html, /hrefLang="en"|hreflang="en"/i);
  assert.match(html, /class="ed-copy-btn"/);
  assert.match(html, /class="ed-lightbox"/);
  assert.match(html, /https:\/\/github\.com\/zaleni/);
  assert.match(html, /https:\/\/huggingface\.co\/zaleni/);

  assert.doesNotMatch(html, /182-6009-6233|zalen1|推免|2001 \/ 09 \/ 10|A1 Group|记忆榜第 1|全榜第 1/);
  assert.doesNotMatch(html, /data-holographic-ticket|DRAG ↔|RESEARCH CONSTELLATION|hybrid-contact-rings|ed-pillars/);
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
  assert.match(html, /<span class="ed-venue-tag">ICLR 2027<\/span>/);
  assert.doesNotMatch(html, /ICLR 2027 Under Review/);
  assert.match(html, /SageVLA-A2: Zero-Shot Instruction Following with Unified Autoregressive Reasoning/);
  assert.match(html, /Open-Source · GitHub 500\+ Stars/);
  assert.match(html, /Rank 2 \/ 320 \(Top 1%\) · National Scholarship · Tongji Outstanding Student/);
  assert.match(html, /Shanghai MagX AI Technology Co\., Ltd\./);
  assert.match(html, /National Scholarship for Graduate Students/);
  assert.match(html, /4th \/ 300\+/);
  assert.match(html, /Jul 2026 — Dec 2026/);
  assert.doesNotMatch(html, /Jul 2026 — Present/);
  assert.match(html, /Honors &amp; Competitions|Honors & Competitions/);
  assert.match(html, /Research Discussions &amp; Collaboration|Research Discussions & Collaboration/);
  assert.match(html, /src="\/videos\/sagevla-a2-overview\.en\.vtt"/);
  assert.match(html, /srcLang="en"|srclang="en"/i);
  assert.match(html, /href="\/#about"/);
  assert.match(html, /aria-current="page"[^>]*>EN<\/a>/);
  assert.match(html, /Physical Intelligence Team/);
  assert.doesNotMatch(html, /A1 Group|ed-pillars|Memory #1/);
  assert.doesNotMatch(html, /上海码极客|工作与实习经历|竞赛与荣誉|研究交流与合作|中文内容概览|Sep 10, 2001/);
});

test("ships optimized public media and restrained editorial styles", async () => {
  const [css, copySource, figureSource, navSource, sageVideo, boundlessVideo, sageFig, sagePoster, boundlessPoster] =
    await Promise.all([
      readFile(new URL("app/homepage.css", root), "utf8"),
      readFile(new URL("app/copy-email-button.tsx", root), "utf8"),
      readFile(new URL("app/paper-figure.tsx", root), "utf8"),
      readFile(new URL("app/section-nav-links.tsx", root), "utf8"),
      stat(new URL("videos/sagevla-a2.mp4", output)),
      stat(new URL("videos/boundless-large-model.mp4", output)),
      stat(new URL("papers/sagevla-a2.png", output)),
      stat(new URL("videos/sagevla-a2-poster.jpg", output)),
      stat(new URL("videos/boundless-large-model-poster.jpg", output)),
    ]);

  await Promise.all([
    access(new URL("avatar.png", output)),
    access(new URL("og-art.png", output)),
    access(new URL("nuclear.png", output)),
    access(new URL("papers/wsa.png", output)),
    access(new URL("papers/sagevla-a2.png", output)),
    access(new URL("papers/mivla.png", output)),
    access(new URL("papers/internvla.png", output)),
    access(new URL("papers/cfquant.png", output)),
    access(new URL("papers/wheat.png", output)),
    access(new URL("logos/shanghai-ai-lab.webp", output)),
    access(new URL("logos/tongji.png", output)),
    access(new URL("logos/nuaa.jpg", output)),
    access(new URL("videos/sagevla-a2-poster.jpg", output)),
    access(new URL("videos/boundless-large-model-poster.jpg", output)),
    access(new URL("videos/sagevla-a2-overview.zh-CN.vtt", output)),
    access(new URL("videos/boundless-large-model-overview.zh-CN.vtt", output)),
    access(new URL("videos/sagevla-a2-overview.en.vtt", output)),
    access(new URL("videos/boundless-large-model-overview.en.vtt", output)),
    access(new URL(".nojekyll", output)),
  ]);

  assert.ok(sageVideo.size > 10_000_000);
  assert.ok(boundlessVideo.size > 12_000_000);
  assert.ok(sageFig.size > 50_000);
  assert.ok(sagePoster.size < 120_000);
  assert.ok(boundlessPoster.size < 80_000);

  assert.doesNotMatch(css, /backdrop-filter/);
  assert.doesNotMatch(css, /--ticket-foil|hybrid-ticket-notch|hybrid-contact-ring-sweep|hybrid-research-atlas/);
  assert.match(css, /\.ed-shell/);
  assert.match(css, /\.ed-pub/);
  assert.match(css, /\.ed-lightbox/);
  assert.match(css, /font-variant-numeric:\s*tabular-nums/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media \(max-width: 960px\)/);
  assert.match(css, /@media \(max-width: 640px\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);

  assert.match(copySource, /navigator\.clipboard/);
  assert.match(figureSource, /showModal/);
  assert.match(navSource, /window\.requestAnimationFrame/);
  assert.match(navSource, /addEventListener\("scroll", scheduleUpdate, \{ passive: true \}\)/);
  assert.match(navSource, /aria-current=\{isActive \? "location" : undefined\}/);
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
  assert.match(sitemap, /2026-12-29/);
  assert.match(robots, /Sitemap: https:\/\/zaleni\.github\.io\/sitemap\.xml/);
});
