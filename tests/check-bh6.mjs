// node tests/check-bh6.mjs  (bughunt 6, BH6-4: the roll handler checks the scene again after waiting for the dice)
// The handler skipped a roll of another scene only when the roll arrived; it then waits for Dice So Nice (up to 12 s). A player whom the GM moved
// to another scene meanwhile got the old scene's splash on the new scene's screen (the token is gone, so it played full screen).
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
let n = 0, f = 0;
const ck = (name, c) => { n++; if (!c) { f++; console.log("FAIL", name); } };
const src = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "../scripts/main.mjs"), "utf8");
const at = src.indexOf("Hooks.on('createChatMessage'");
const body = at < 0 ? "" : src.slice(at, src.indexOf("\nHooks.on(", at + 10));
const iWait = body.indexOf("await waitDice(message)"), iPlay = body.indexOf("Stage.play(ev");
ck("handler found", at >= 0 && iWait > 0 && iPlay > iWait);
ck("scene checked after the dice wait", /if \(!sameScene\(message\)\) return/.test(body.slice(iWait, iPlay)));
const def = /const sameScene = \(message\) => \{ (const sid = [^}]+) \};/.exec(src);
ck("sameScene defined", !!def);
if (def) {
  const fn = new Function("message", "canvas", def[1]);
  ck("same scene plays", fn({ speaker: { scene: "A" } }, { scene: { id: "A" } }) === true);
  ck("another scene does not", fn({ speaker: { scene: "A" } }, { scene: { id: "B" } }) === false);
  ck("no scene on the roll plays", fn({ speaker: {} }, { scene: { id: "B" } }) === true);
  ck("no canvas plays", fn({ speaker: { scene: "A" } }, null) === true);
}
console.log(`check-bh6: ${n} checks, ${f} failed`);
process.exit(f ? 1 : 0);
