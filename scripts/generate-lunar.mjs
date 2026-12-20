import handler from "../api/lunar.js";
import { writeFileSync } from "node:fs";
let data;
const res = { setHeader() {}, status() { return this; }, json(v) { data = v; } };
handler({}, res);
writeFileSync(new URL("../public/lunar.json", import.meta.url), JSON.stringify(data) + "\n");
console.log(JSON.stringify(data));
