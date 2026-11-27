// @bun
// load/slow.ts
import { readFileSync } from "fs";
import { connect as tcp } from "net";
import { connect as tlsConnect } from "tls";
import { parseArgs } from "util";
var { values: opt } = parseArgs({
  options: {
    api: { type: "string", default: "https://10.0.0.3" },
    origin: { type: "string", default: "https://bench.example" },
    codes: { type: "string" },
    count: { type: "string", default: "1" },
    hold: { type: "string", default: "90" },
    out: { type: "string" }
  }
});
var url = new URL(opt.api);
var secure = url.protocol === "https:";
var port = Number(url.port || (secure ? 443 : 80));
var codes = JSON.parse(readFileSync(opt.codes, "utf8"));
var count = Number(opt.count);
var opened = [];
var started = performance.now();
function slowReader(code) {
  const entry = { at: performance.now() - started, closedAt: null, upgraded: false };
  opened.push(entry);
  const key = Buffer.from(crypto.getRandomValues(new Uint8Array(16))).toString("base64");
  const socket = secure ? tlsConnect({ host: url.hostname, port, rejectUnauthorized: false, ALPNProtocols: ["http/1.1"] }) : tcp({ host: url.hostname, port });
  socket.once(secure ? "secureConnect" : "connect", () => {
    socket.write(`GET /tables/${code}/ws HTTP/1.1\r
Host: ${url.host}\r
Origin: ${opt.origin}\r
Upgrade: websocket\r
` + `Connection: Upgrade\r
Sec-WebSocket-Key: ${key}\r
Sec-WebSocket-Version: 13\r
\r
`);
  });
  socket.once("data", (chunk) => {
    entry.upgraded = chunk.toString("latin1").startsWith("HTTP/1.1 101");
    socket.pause();
  });
  socket.on("close", () => entry.closedAt = performance.now() - started);
  socket.on("error", () => {});
}
for (let i = 0;i < count; i++)
  slowReader(codes[i % codes.length]);
await Bun.sleep(Number(opt.hold) * 1000);
var closed = opened.filter((o) => o.closedAt !== null).map((o) => o.closedAt - o.at).sort((a, b) => a - b);
var report = {
  slowReaders: opened.length,
  upgraded: opened.filter((o) => o.upgraded).length,
  closedByServer: closed.length,
  closeAfterMs: closed.length ? { min: closed[0], med: closed[Math.floor(closed.length / 2)], max: closed.at(-1) } : null,
  holdS: Number(opt.hold)
};
var json = JSON.stringify(report);
if (opt.out)
  await Bun.write(opt.out, json);
else
  console.log(json);
process.exit(0);
