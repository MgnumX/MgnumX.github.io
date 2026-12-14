import assert from "node:assert/strict";
import test from "node:test";

// Exercise the ESM pipeline used by Astro while the svgo@4.1.0 override is in place.
import { optimize } from "svgo";

test("SVG optimization applies class, child and attribute selectors to the intended shape", () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg">
    <style>.brand > rect.active { fill: #123456 } .brand > rect[data-part="logo"] { stroke: #2468ac }</style>
    <g class="brand">
      <rect class="active" data-part="logo" width="16" height="16"/>
      <rect width="8" height="8"/>
    </g>
  </svg>`;
  const { data } = optimize(svg, { plugins: ["inlineStyles"] });
  const shapes = data.match(/<rect\b[^>]*>/g);
  assert.equal(shapes?.length, 2);
  assert.match(shapes[0], /fill:\s*#123456/);
  assert.match(shapes[0], /stroke:\s*#2468ac/);
  assert.doesNotMatch(shapes[1], /fill|stroke|style/);
});
