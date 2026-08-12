import { copyFile, mkdir } from "node:fs/promises";

const clientOutput = new URL("../dist/client/", import.meta.url);
const englishFile = new URL("en.html", clientOutput);
const englishDirectory = new URL("en/", clientOutput);

await mkdir(englishDirectory, { recursive: true });
await copyFile(englishFile, new URL("index.html", englishDirectory));
