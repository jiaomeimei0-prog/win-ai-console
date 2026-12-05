const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const out = path.join(root, "public");
const files = ["index.html", "app.js", "styles.css"];

fs.mkdirSync(out, { recursive: true });
for (const name of files) {
  fs.copyFileSync(path.join(root, name), path.join(out, name));
}
console.log(`wrote ${files.length} files to public/`);
