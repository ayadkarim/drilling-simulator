// Physics tests: extract pure functions from index.html and verify known examples.
const fs = require("fs");
const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const m = html.match(/\/\* ===== Pure physics[\s\S]*?\/\* ===== End pure physics ===== \*\//);
if (!m) { console.error("physics block not found"); process.exit(1); }
eval(m[0]);
let pass = 0, fail = 0;
function eq(name, got, want, tol = 0.01) {
  const ok = Math.abs(got - want) <= tol;
  console.log((ok ? "PASS" : "FAIL") + " " + name + " = " + got + (ok ? "" : " want " + want));
  ok ? pass++ : fail++;
}
function ok(name, cond) { console.log((cond ? "PASS" : "FAIL") + " " + name); cond ? pass++ : fail++; }

// Known well-control examples
eq("hydrostatic 10ppg@10000ft", hydrostatic(10, 10000), 5200);
eq("hydrostatic 9.6ppg@9600ft", hydrostatic(9.6, 9600), 4792.32, 0.1);
eq("SIDPP form10.1 vs mud9.6 @9600", sidpp(10.1, 9.6, 9600), 249.6, 0.1);
eq("SIDPP balanced = 0", sidpp(9.6, 9.6, 9600), 0);
eq("kill MW back to formation EMW", killMW(9.6, 249.6, 9600), 10.1, 0.001);
eq("kill MW classic: 10 + 500/(0.052*10000)", killMW(10, 500, 10000), 10.9615, 0.001);
eq("influx zero when overbalanced", influxRate(-50), 0);
ok("influx grows with underbalance", influxRate(400) > influxRate(100));
ok("influx capped", influxRate(100000) <= 2.5);
eq("pump friction zero at 0 SPM", pumpFriction(0), 0);
ok("pump friction rises with SPM", pumpFriction(60) > pumpFriction(30));
eq("choke pressure zero no flow", chokePressure(0, 50, 0), 0);
ok("closing choke raises pressure", chokePressure(30, 20, 0) > chokePressure(30, 80, 0));
ok("gas raises choke pressure", chokePressure(30, 50, 1) > chokePressure(30, 50, 0));

// Scenario: gas kick while drilling -> pit gain & flow out > flow in
let s = newState("kick");
let c = { spm: 30, rpm: 90, wob: 18, choke: 60, mw: 9.6 };
for (let i = 0; i < 40; i++) stepSim(s, c, 0.25, "kick"); // 10 sim-min
ok("kick detected", s.kicked === true);
ok("pit gain after kick > 2 bbl", s.pitGain > 2);
ok("flow out > flow in during kick", s.flowOut > s.flowIn);
ok("depth increased while drilling", s.depth > 9850);

// Shut in: pumps off, rotary off, BOP closed -> SIDPP/SICP readings
s.bopOpen = false;
stepSim(s, { spm: 0, rpm: 0, wob: 0, choke: 60, mw: 9.6 }, 0.25, "kick");
ok("shut-in registered", s.shutIn === true);
eq("SIDPP reading ~250 psi", s.sidpp, 250, 2);
ok("SICP > SIDPP (gas column)", s.sicp > s.sidpp);

// Circulate with kill mud through choke -> gas out, well killed
let guard = 0;
while (!s.killed && guard++ < 400) {
  stepSim(s, { spm: 30, rpm: 0, wob: 0, choke: 55, mw: 10.1 }, 0.25, "kick");
}
ok("well killed after circulation", s.killed === true);
ok("gas removed", s.gasInWell < 0.05);

// Normal scenario: no kick
let n = newState("normal");
for (let i = 0; i < 40; i++) stepSim(n, c, 0.25, "normal");
ok("normal drilling: no kick, no pit gain", !n.kicked && n.pitGain === 0);

// Swab scenario while tripping
let w = newState("swab");
for (let i = 0; i < 20; i++) stepSim(w, { spm: 0, rpm: 0, wob: 0, choke: 60, mw: 9.6 }, 0.25, "swab");
ok("swab kick while tripping", w.kicked && w.pitGain > 0);

// Gas migration: shut-in pressures rise together without circulation
let g = newState("migration");
g.bopOpen = false;
stepSim(g, { spm: 0, rpm: 0, wob: 0, choke: 60, mw: 9.6 }, 0.25, "migration");
const sid0 = g.sidpp, sic0 = g.sicp;
for (let i = 0; i < 20; i++) stepSim(g, { spm: 0, rpm: 0, wob: 0, choke: 60, mw: 9.6 }, 0.25, "migration");
ok("gas migration raises SIDPP & SICP together", g.sidpp > sid0 && g.sicp > sic0);
eq("migration rise equal on both gauges", g.sidpp - sid0, g.sicp - sic0, 1);

console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
