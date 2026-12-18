#!/usr/bin/env python3
"""Validate the scenarios and candidates, check the constraints, write site/data.js.

    tools/build.py           build site/data.js
    tools/build.py --check   validate only, and fail if site/data.js is out of date
"""
import json
import math
import pathlib
import sys

import yaml

ROOT = pathlib.Path(__file__).resolve().parent.parent
LEVELS = ["Reported", "Model", "Bit-exact", "Implemented", "Measured"]
METRICS = {
    "clock_mhz", "coded_throughput_gbps", "info_throughput_gbps", "latency_cycles", "lut", "ff", "bram",
    "dsp", "cores", "area_mm2", "power_w", "energy_pj_per_bit",
}
OPS = {">=": lambda a, b: a >= b, "<=": lambda a, b: a <= b}
errors = []


def err(path, msg):
    errors.append(f"{path.relative_to(ROOT)}: {msg}")


def need(path, d, keys):
    for k in keys:
        if d.get(k) in (None, "", []):
            err(path, f"missing field '{k}'")


def fer_at(points, ebn0):
    """FER at ebn0 by log-linear interpolation; None outside the measured range."""
    pts = sorted(p for p in points if p[1] > 0)
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        if x0 <= ebn0 <= x1:
            t = 0 if x1 == x0 else (ebn0 - x0) / (x1 - x0)
            return 10 ** (math.log10(y0) + t * (math.log10(y1) - math.log10(y0)))
    return None


def check(constraint, sub):
    """Returns (status, value) with status in pass, fail, unknown."""
    m = constraint["metric"]
    if m == "fer":
        v = fer_at(sub.get("fer") or [], constraint["at_ebn0"])
    elif m == "verification":
        v = sub["verification"]["level"]
    else:
        v = (sub.get("metrics") or {}).get(m)
    if v is None:
        return "unknown", None
    return ("pass" if OPS[constraint["op"]](v, constraint["value"]) else "fail"), v


def load():
    scenarios = []
    for sdir in sorted((ROOT / "scenarios").iterdir()):
        spath = sdir / "scenario.yml"
        if not spath.exists():
            continue
        scn = yaml.safe_load(spath.read_text())
        need(spath, scn, ["title", "status", "summary", "code", "channel", "constraints", "ranking", "bench"])
        if scn.get("status") not in ("draft", "open", "closed"):
            err(spath, "status must be draft, open or closed")
        for c in scn.get("constraints", []):
            if c.get("op") not in OPS:
                err(spath, f"constraint operator must be one of {sorted(OPS)}")
            if c.get("metric") not in METRICS | {"fer", "verification"}:
                err(spath, f"unknown constraint metric '{c.get('metric')}'")
        scn["id"] = sdir.name
        scn["submissions"] = []
        for path in sorted((sdir / "submissions").glob("*.yml")):
            sub = yaml.safe_load(path.read_text())
            need(path, sub, ["title", "kind", "date", "authors", "source", "target", "metrics", "verification"])
            if (sub.get("target") or {}).get("class") not in ("FPGA", "ASIC", "CPU", "GPU"):
                err(path, "target.class must be FPGA, ASIC, CPU or GPU")
            if sub.get("kind") not in ("submitted", "literature"):
                err(path, "kind must be submitted or literature")
            for k in sub.get("metrics") or {}:
                if k not in METRICS:
                    err(path, f"unknown metric '{k}' (known: {sorted(METRICS)})")
            level = (sub.get("verification") or {}).get("level")
            if level not in range(len(LEVELS)):
                err(path, f"verification.level must be 0 to {len(LEVELS) - 1}")
                continue
            sub["id"] = path.stem
            sub["date"] = str(sub["date"])
            sub["checks"] = []
            for c in scn.get("constraints", []):
                if c.get("op") in OPS:
                    status, value = check(c, sub)
                    sub["checks"].append({"status": status, "value": value})
            states = [c["status"] for c in sub["checks"]]
            sub["status"] = "fail" if "fail" in states else "unknown" if "unknown" in states else "pass"
            scn["submissions"].append(sub)
        scenarios.append(scn)
    return scenarios


def main():
    scenarios = load()
    if errors:
        print("\n".join(errors), file=sys.stderr)
        sys.exit(1)
    data = {"levels": LEVELS, "scenarios": scenarios}
    out = "window.BENCH = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n"
    target = ROOT / "site" / "data.js"
    n = sum(len(s["submissions"]) for s in scenarios)
    if "--check" in sys.argv:
        if not target.exists() or target.read_text() != out:
            print("site/data.js is out of date: run tools/build.py", file=sys.stderr)
            sys.exit(1)
        print(f"ok: {len(scenarios)} scenarios, {n} candidates")
        return
    target.write_text(out)
    print(f"site/data.js written: {len(scenarios)} scenarios, {n} candidates")


if __name__ == "__main__":
    main()
