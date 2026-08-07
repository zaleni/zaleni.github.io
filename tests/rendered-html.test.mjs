import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const output = new URL("../dist/client/", import.meta.url);

test("exports a clear Chinese academic homepage", async () => {
  const html = await readFile(new URL("index.html", output), "utf8");

  assert.match(html, /<html lang="zh-CN">/);
  assert.match(html, /<title>江佳浩｜具身智能算法研究<\/title>/);
  assert.match(html, /江佳浩/);
  assert.match(html, /关于我/);
  assert.match(html, /论文与研究/);
  assert.match(html, /近期动态/);
  assert.match(html, /同济大学/);
  assert.match(html, /上海人工智能实验室/);
  assert.match(html, /WSA₁: a 3D-Centric World-Spatial-Action Model/);
  assert.match(html, /Jiahao Jiang/);
  assert.match(html, /Jianing Zhang/);
  assert.match(html, /CVPR 2026 Findings/);
  assert.match(html, /InternVLA-A1\.5/);
  assert.match(html, /Pseudo-Label Refinement for Robust Wheat Head Segmentation/);
  assert.match(html, /专业排名 11 \/ 204 · 前 6%/);
  assert.match(html, /href="#publications"/);
  assert.match(html, /https:\/\/github\.com\/zaleni/);
  assert.match(html, /https:\/\/arxiv\.org\/abs\/2607\.03941/);

  assert.doesNotMatch(html, /招聘速览|能力闭环|如果你正在寻找/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|Building your site/);
  assert.doesNotMatch(html, /182-6009-6233|zalen1/);
});

test("ships publication assets and responsive accessibility rules", async () => {
  const [css] = await Promise.all([
    readFile(new URL("app/globals.css", root), "utf8"),
    access(new URL("avatar.png", output)),
    access(new URL("og.png", output)),
    access(new URL("papers/wsa.png", output)),
    access(new URL("papers/mivla.png", output)),
    access(new URL("papers/internvla.png", output)),
    access(new URL("papers/wheat.png", output)),
    access(new URL(".nojekyll", output)),
  ]);

  assert.match(css, /\.academic-grid/);
  assert.match(css, /@media \(max-width: 1240px\)/);
  assert.match(css, /@media \(max-width: 640px\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /\.skip-link/);
  assert.doesNotMatch(css, /_sites-preview|react-loading-skeleton/);
});

test("exports the previous profile version on an isolated comparison route", async () => {
  const html = await readFile(new URL("profile.html", output), "utf8");

  assert.match(html, /<title>江佳浩｜履历型个人主页（对比版）<\/title>/);
  assert.match(html, /同济大学硕士 · 上海人工智能实验室 Research Intern/);
  assert.match(html, /履历速览/);
  assert.match(html, /能力闭环/);
  assert.match(html, /核心能力/);
  assert.match(html, /工作与实习/);
  assert.match(html, /代表研究/);
  assert.match(html, /WSA₁/);
  assert.match(html, /MiVLA/);
  assert.match(html, /InternVLA-A1\.5/);
  assert.match(html, /返回学术版/);
  assert.match(html, /href="\/"/);
  assert.match(html, /noindex/);
  assert.doesNotMatch(html, /182-6009-6233|zalen1/);
});
