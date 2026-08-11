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
  assert.match(html, /关于我/);
  assert.match(html, /我目前是<strong>同济大学<\/strong>硕士研究生/);
  assert.match(html, /上海人工智能实验室（AI Lab）/);
  assert.match(html, /world dynamics 与 action generation 的联合建模/);
  assert.match(html, /论文与研究/);
  assert.match(html, /工作与实习经历/);
  assert.match(html, /竞赛与荣誉/);
  assert.match(html, /研究交流与合作/);

  assert.match(html, /WSA₁: a 3D-Centric World-Spatial-Action Model/);
  assert.match(html, /InternVLA-A1\.5/);
  assert.match(html, /针对低比特 Transformer 的无约束训练后量化/);
  assert.match(html, /CFQuant/);
  assert.match(html, /Qwen3-8B 在 W4\/A4 下的六项零样本平均准确率达 67\.21%/);
  assert.match(html, /Pseudo-Label Refinement for Robust Wheat Head Segmentation/);
  assert.match(html, /src="\/papers\/cfquant\.png"/);

  assert.match(html, /InternVLA-A2 核心研发/);
  assert.match(html, /src="\/videos\/a1_5\.mp4"/);
  assert.match(html, /src="\/videos\/boundless-large-model\.mp4"/);
  assert.match(html, /kind="captions"/);
  assert.match(html, /100\+ 支队伍中获得总榜第 4/);
  assert.match(html, /专业排名 11 \/ 204 · 前 6%/);

  assert.match(html, /class="hybrid-skip"/);
  assert.match(html, /class="hybrid-contact-email"/);
  assert.match(html, /aria-label="其他个人链接"/);
  assert.match(html, /https:\/\/github\.com\/zaleni/);
  assert.match(html, /https:\/\/huggingface\.co\/zaleni/);

  assert.doesNotMatch(html, /暂无公开 overview 图/);
  assert.doesNotMatch(html, /招聘速览|能力闭环|如果你正在寻找/);
  assert.doesNotMatch(html, /个人贡献|结果与验证/);
  assert.doesNotMatch(html, /182-6009-6233|zalen1|A1 Group|推免/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|Building your site/);
});

test("ships all public media and responsive accessibility styles", async () => {
  const [css, a15Video, boundlessVideo] = await Promise.all([
    readFile(new URL("app/homepage.css", root), "utf8"),
    stat(new URL("videos/a1_5.mp4", output)),
    stat(new URL("videos/boundless-large-model.mp4", output)),
  ]);

  await Promise.all([
    access(new URL("avatar.png", output)),
    access(new URL("og.png", output)),
    access(new URL("icon.png", output)),
    access(new URL("papers/wsa.png", output)),
    access(new URL("papers/mivla.png", output)),
    access(new URL("papers/internvla.png", output)),
    access(new URL("papers/cfquant.png", output)),
    access(new URL("papers/wheat.png", output)),
    access(new URL("logos/shanghai-ai-lab.webp", output)),
    access(new URL("videos/a1_5-poster.jpg", output)),
    access(new URL("videos/boundless-large-model-poster.jpg", output)),
    access(new URL("videos/a1_5-overview.zh-CN.vtt", output)),
    access(new URL("videos/boundless-large-model-overview.zh-CN.vtt", output)),
    access(new URL(".nojekyll", output)),
  ]);

  assert.ok(a15Video.size > 20_000_000);
  assert.ok(boundlessVideo.size > 12_000_000);
  assert.match(css, /\.hybrid-grid/);
  assert.match(css, /\.hybrid-skip/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media \(max-width: 1080px\)/);
  assert.match(css, /@media \(max-width: 680px\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /\.hybrid-contact\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\) minmax\(300px, 310px\)/s);
  assert.match(css, /\.hybrid-contact-actions\s*\{[^}]*width:\s*min\(100%, 310px\)/s);
});

test("keeps only the production route and is configured for GitHub Pages", async () => {
  const [workflow, nextConfig, gitignore, sitemap, robots] = await Promise.all([
    readFile(new URL(".github/workflows/deploy-pages.yml", root), "utf8"),
    readFile(new URL("next.config.ts", root), "utf8"),
    readFile(new URL(".gitignore", root), "utf8"),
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
  assert.match(sitemap, /https:\/\/zaleni\.github\.io\//);
  assert.match(robots, /Sitemap: https:\/\/zaleni\.github\.io\/sitemap\.xml/);
});
