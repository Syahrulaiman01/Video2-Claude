# Builds rm/src/quiz.json + rm/src/timing.json from scripts/quiz_src.json, aligned to the VO transcript
# (scripts/words_raw.json from transcribe.py). Without a transcript (--synthetic) it invents a natural pace, for previews.
# Markup in any text: *word* = highlighted (orange). Spoken order: hook lines, then per level: say, q, count, ans,
# the mid hook after level `mid.after`, the cta lines, then outroVO.
import json, os, re, sys, difflib
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = json.load(open(f"{P}/scripts/quiz_src.json"))
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
segs = []  # (tag, text)
for h in S["hook"]: segs.append(("hook", h))
for i, L in enumerate(S["levels"]):
    for k in ("say", "q", "count", "ans"): segs.append((f"L{i}.{k}", L[k]))
    if S.get("mid") and S["mid"]["after"] == i + 1:
        for m in S["mid"]["lines"]: segs.append(("mid", m))
for c in S["cta"]: segs.append(("cta", c))
segs.append(("outro", S["outroVO"]))
toks = [(tag, w) for tag, txt in segs for w in txt.split()]
synthetic = "--synthetic" in sys.argv or not os.path.exists(f"{P}/scripts/words_raw.json")
times = []
if synthetic:
    t = 0.3; prev = None
    for tag, w in toks:
        if tag != prev and prev is not None:
            t += {"count": 0.9, "say": 0.5}.get(tag.split(".")[-1], 0.45) + (1.2 if prev.endswith(".q") else 0)
        times.append(round(t, 2)); t += 0.95 if tag.endswith(".count") else 0.36 + 0.02 * len(w); prev = tag
    end_vo = t
else:
    W = json.load(open(f"{P}/scripts/words_raw.json")); j = 0
    for tag, w in toks:
        n = norm(w); best, bi = 0, None
        for k in range(j, min(len(W), j + 6)):
            r = difflib.SequenceMatcher(None, n, norm(W[k][2])).ratio()
            if r > best: best, bi = r, k
        if bi is not None and best >= 0.55: times.append(W[bi][0]); j = bi + 1
        else: times.append(None)
    for i, v in enumerate(times):  # interpolate misses
        if v is None:
            a = next((times[k] for k in range(i - 1, -1, -1) if times[k] is not None), 0.0)
            b = next((times[k] for k in range(i + 1, len(times)) if times[k] is not None), a + 0.8)
            times[i] = round(a + 0.3, 2) if b - a > 0.6 else round((a + b) / 2, 2)
    miss = sum(1 for v in times if v is None); end_vo = W[-1][1]
wd = lambda tag: [[times[i], w.strip("*"), 1 if w.startswith("*") else 0] for i, (tg, w) in enumerate(toks) if tg == tag]
def lines(tag):
    out, cur = [], []
    idx = [i for i, (tg, _) in enumerate(toks) if tg == tag]
    for txt in [x for g, x in segs if g == tag]:
        n = len(txt.split()); out.append([[times[i], toks[i][1].strip("*"), 1 if toks[i][1].startswith("*") else 0] for i in idx[:n]]); idx = idx[n:]
    return out
first = lambda tag: wd(tag)[0][0]
Q = {"hook": {"start": 0, "lines": lines("hook")}, "levels": [], "outroHead": S["outroHead"], "outroSub": S["outroSub"], "total": len(S["levels"])}
for i, L in enumerate(S["levels"]):
    q = wd(f"L{i}.q"); qe = q[-1][0] + 0.45
    Q["levels"].append({"n": i + 1, "theme": L["theme"], "start": round(first(f"L{i}.say") - 0.35, 2), "qStart": round(q[0][0] - 0.25, 2), "q": q, "opts": L["opts"],
        "optAt": [round(qe + k * 0.2, 2) for k in range(4)], "count": first(f"L{i}.count"), "countW": [w[0] for w in wd(f"L{i}.count")], "reveal": round(first(f"L{i}.ans") - 0.08, 2),
        "correct": L["correct"], "ans": wd(f"L{i}.ans"), "ar": L.get("ar", ""), "ref": L.get("ref", "")})
for i, L in enumerate(Q["levels"]):
    L["end"] = Q["levels"][i + 1]["start"] if i + 1 < len(Q["levels"]) else None
Q["hook"]["end"] = Q["levels"][0]["start"]
if S.get("mid"):
    a = S["mid"]["after"]; m = lines("mid"); Q["mid"] = {"after": a, "start": round(m[0][0][0] - 0.3, 2), "lines": m}
    Q["levels"][a - 1]["end"] = Q["mid"]["start"]; Q["mid"]["end"] = Q["levels"][a]["start"] if a < len(Q["levels"]) else None
c = lines("cta"); Q["cta"] = {"start": round(c[0][0][0] - 0.3, 2), "lines": c}
Q["levels"][-1]["end"] = Q["cta"]["start"]
o = wd("outro"); nak = o[0][0]; jom = next((w[0] for w in o if norm(w[1]) == "jom"), nak + 2); amina = next((w[0] for w in o if norm(w[1]).startswith("amina")), jom + 1.2)
Q["cta"]["end"] = round(nak - 0.25, 2)
T = {"outro": round(nak - 0.25, 2), "nak": nak, "jom": jom, "amina": amina, "chime": round(max(amina + 1.0, end_vo - 0.2), 2), "END": round(max(end_vo + 1.6, amina + 2.6), 2)}
json.dump(Q, open(f"{P}/rm/src/quiz.json", "w"), ensure_ascii=False); json.dump(T, open(f"{P}/rm/src/timing.json", "w"))
print("synthetic" if synthetic else f"aligned (interpolated {sum(1 for v in times if v is None)})", T)
for L in Q["levels"]: print(L["n"], L["start"], "q", L["qStart"], "count", L["count"], "reveal", L["reveal"], "end", L["end"])
