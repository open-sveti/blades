process.env.RAYON_NUM_THREADS ??= "1";

const fs = require("fs");
const { bundle, Features } = require("lightningcss");

const files = {
  "node_modules/@picocss/pico/css/pico.css": "css/pico.canonical.css",
  "src/pico.css": "css/pico.comparable.css",
};

/** Bundle each Pico stylesheet with CSS nesting forcibly flattened for diffing. */
for (const [filename, output] of Object.entries(files)) {
  const { code } = bundle({ filename, include: Features.Nesting });
  fs.writeFileSync(output, code);
}
