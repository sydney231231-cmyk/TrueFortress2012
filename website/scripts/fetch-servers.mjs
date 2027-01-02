// Fetches the live True Fortress 2012 server list from Steam and writes src/data/live_servers.json.
// Runs in the website's GitHub Actions job before the site is built. Needs STEAM_API_KEY (repo secret).
// The key is only sent to api.steampowered.com and is never written to any file or log.
// Server addresses are NOT saved: servers use Steam networking (FakeIP) and are joined from the in-game browser.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "data", "live_servers.json");
const GAMEDIR = "truefortress2012";

function write(data) {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, JSON.stringify(data, null, 2) + "\n");
}

function clean(text, max) {
  // plain text only, no control characters, limited length
  return String(text ?? "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max);
}

const updated = new Date().toISOString();
const key = process.env.STEAM_API_KEY;

if (!key) {
  console.log("STEAM_API_KEY not set - live server list skipped");
  write({ ok: false, updated, servers: [] });
  process.exit(0);
}

// Source SDK Base 2013 Multiplayer - the app every Source mod server runs under
const APPID = "243750";

async function query(filter) {
  const params = new URLSearchParams({ key, filter, limit: "5000" });
  const res = await fetch(`https://api.steampowered.com/IGameServersService/GetServerList/v1/?${params}`, {
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`Steam answered HTTP ${res.status}`);
  const body = await res.json();
  return Array.isArray(body?.response?.servers) ? body.response.servers : [];
}

try {
  let raw = await query(`\\appid\\${APPID}\\gamedir\\${GAMEDIR}`);
  if (raw.length === 0) {
    // diagnostics only (public info): which mod folders Steam lists for this app
    const all = await query(`\\appid\\${APPID}`);
    const dirs = {};
    for (const s of all) dirs[String(s.gamedir ?? "?")] = (dirs[String(s.gamedir ?? "?")] ?? 0) + 1;
    console.log(`No ${GAMEDIR} servers found; app ${APPID} has ${all.length} server(s) by folder: ${JSON.stringify(dirs)}`);
    raw = all;
  }

  const servers = raw
    .filter((s) => String(s.gamedir ?? "").toLowerCase() === GAMEDIR)
    .map((s) => {
      // same numbers the in-game server browser shows
      return {
        name: clean(s.name, 96) || "Unnamed server",
        map: clean(s.map, 64),
        players: Math.max(0, Number(s.players) || 0),
        bots: Math.max(0, Number(s.bots) || 0),
        max_players: Math.max(0, Number(s.max_players) || 0),
        os: s.os === "l" ? "Linux" : s.os === "w" ? "Windows" : "",
      };
    })
    .sort((a, b) => b.players - a.players || b.bots - a.bots || a.name.localeCompare(b.name));

  console.log(`Live server list: ${servers.length} server(s)`);
  write({ ok: true, updated, servers });
} catch (err) {
  // never print the URL (it contains the key)
  console.log(`Live server list unavailable: ${err instanceof Error ? err.message.replaceAll(key, "***") : "error"}`);
  write({ ok: false, updated, servers: [] });
}
