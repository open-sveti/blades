process.env.RAYON_NUM_THREADS ??= "1";

const fs = require("fs");
const prettier = require("prettier");
const { bundle, transform, Features } = require("lightningcss");

const files = {
  "node_modules/@picocss/pico/css/pico.css": "css/pico.canonical.css",
  "src/pico.css": "css/pico.comparable.css",
};

/** Bundle with flattened nesting and normalize via Prettier config for clean diffs. */
(async () => {
  for (const [filename, output] of Object.entries(files)) {
    const bundled = bundle({ filename, include: Features.Nesting }).code.toString();
    const options = await prettier.resolveConfig(output);
    const formatted = await prettier.format(bundled, { ...options, filepath: output });
    const { code } = transform({ filename: output, code: Buffer.from(formatted) });
    fs.writeFileSync(output, code);
  }
})();
