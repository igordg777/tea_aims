const fs = require("fs");
const path = require("path");

const files = [
  "composer.md",
  "gemini3flash.md",
  "ggz.md",
  "GPT-5.1.txt",
  "gpt5_2_codex.md",
  "gpt5_2.md",
  "opus.md",
  "sonet4_5.md",
  "sonet4.md"
];

const data = files.reduce((acc, fileName) => {
  const filePath = path.join(__dirname, "..", fileName);
  const content = fs.readFileSync(filePath, "utf8");
  const sanitized = content
    .replace(/модель/gi, "")
    .replace(/ {2,}/g, " ")
    .replace(/^\s+|\s+$/g, "")
    .replace(/\r/g, "");
  acc[fileName] = sanitized;
  return acc;
}, {});

const outputPath = path.join(__dirname, "..", "file-contents.js");
const serialized = JSON.stringify(data, null, 2);

fs.writeFileSync(
  outputPath,
  `// Сгенерировано ${new Date().toISOString()}\nwindow.FILE_CONTENTS = ${serialized};\n`
);

