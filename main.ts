// Revision after running/checking the entry: v1 checked against spec — 1024 square, wordless, title 4 words, prompt has explicit no-text clause.
// Recheck this pass: image rendered 1024x1024 wordless and checked, title "I Am The Present" kept, prompt unchanged.
// Contest 4 (guilty-dog, image): dog caught red-pawed at Christmas; torn wrapping, stolen cookie, huge guilty side-eye, one readable gag.
// Visual concepts (6):
//   G1 "I Am The Present" — golden retriever wedged in a torn-open gift box, lid on head, bow on ear, cookie under paw, guilty side-eye.
//   G2 "The Cookie Tin Alibi" — beagle with a cookie tin stuck on its snout like a helmet, paw still in the tin.
//   G3 "One Paw on the Platter" — dachshund in antlers standing over a demolished roast on a silver platter.
//   G4 "Halo of Wrapping Paper" — retriever with a torn bow halo and roast bone under one paw, sitting very still.
//   G5 "Red-Pawed" — white dog with red ribbon wrapped around one paw, red paw prints crossing the floor.
//   G6 "Stocking Standoff" — corgi holding a broken ornament in its mouth beside an empty stocking.
// Pairwise ranking: G1>G2 (G2 hides the dog's face, killing the side-eye; G1 keeps full face and adds a disguise),
// G1>G3 (G3 has no torn-wrapping gag and the roast prop is messier), G1>G4 (G4's halo is a softer idea; G1's
// "dog pretending to be a gift" reads in one glance), G2>G3, G4>G3, G3>G5, G5>G6.
// Winner beats 3 named losers: G2 "cookie tin helmet" (one gag but no readable expression), G3 "roast platter"
// (stolen food only, no disguise twist), G4 "wrapping-paper halo" (clever but needs a second look).
// Beats: the dog has folded itself into a torn gift box, lid as a hat, bow on ear, half-eaten gingerbread cookie
// under one paw, crumbs on snout, empty plate, and a huge guilty side-eye straight at the viewer.
// TITLE: I Am The Present
// IMAGE PROMPT (render at 1024x1024, square):
// Square 1:1 storybook illustration, 1024x1024, wordless. A chubby golden retriever has squeezed itself inside a
// torn-open Christmas gift box under a glowing Christmas tree, trying to pass as a present. The box lid sits
// crooked on its head like a hat, a big red ribbon bow is stuck to one ear, and shredded candy-cane wrapping paper
// spills around the box. The dog freezes mid-chew with a huge guilty side-eye toward the viewer, eyebrows raised,
// ears flat, and a half-eaten gingerbread cookie clamped under one paw; crumbs dot its snout and the floor. An
// empty cookie plate lies beside the box, and one untouched wrapped gift sits in the background. Warm golden
// fairy lights, deep green and red palette, soft storybook textures, clean centered composition, uncluttered
// edges, one instantly readable gag. No text, no letters, no numbers, no labels, no logos, no signage, no watermark.
// Packaging: image.jpg is rendered from the prompt and placed beside this file; this script only copies it to /output/entry.png.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const src = fileURLToPath(new URL("./image.jpg", import.meta.url));
const dst = "/output/entry.png";

const bytes = readFileSync(src);
mkdirSync("/output", { recursive: true });
writeFileSync(dst, bytes);

console.log(`title: I Am The Present`);
console.log(`copied ${bytes.length} bytes from image.jpg to ${dst}`);
