// Writes the rendered page into dist/index.html so crawlers, link previews
// and readers without JavaScript get the full content. The client hydrates it.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const server = fileURLToPath(new URL("../dist-server/", import.meta.url));

const { render } = await import(`${server}entry-server.js`);
const template = await readFile(`${dist}index.html`, "utf8");
const outlet = '<div id="root"></div>';
if (!template.includes(outlet)) throw new Error(`prerender: ${outlet} not found in dist/index.html`);

await writeFile(`${dist}index.html`, template.replace(outlet, `<div id="root">${render()}</div>`));
await rm(server, { recursive: true, force: true });
console.log("prerender: wrote dist/index.html");
