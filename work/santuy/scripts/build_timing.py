# Derives every on-screen cue from the voiceover word timestamps (scripts/words_vo.json).
# All times are video seconds; the VO starts at OFF so the opening hit lands first.
import json, os
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(f"{P}/scripts/words_vo.json")); OFF = 0.8
def at(word, n=1):
    k = 0
    for a, b, t in W:
        if t.strip(".,!?").lower().startswith(word.lower()):
            k += 1
            if k == n: return round(a + OFF, 3)
    raise KeyError(word)
vo_end = W[-1][1] + OFF
T = {
  "OFF": OFF, "BPM": 120,
  "S1": 0, "title1": OFF, "title2": at("Friendly"), "ed": at("ke", 1),
  "S2": at("Kali") - 0.2, "logoL": at("Santuy", 2), "vs": at("bertemu"), "logoR": at("MacMinton"),
  "info1": at("dalam"), "level": at("High"),
  "S3": at("Lapan") - 0.2, "fmtStat1": at("Lapan"), "fmtStat2": at("32"),
  "cats": [at("Empat"), at("dua", 1), at("dua", 2)],
  "fmtRule": at("Satu") - 0.3, "rule": [at("Satu"), at("42"), at("tanpa")],
  "B1": at("Inilah") - 0.25, "B2": at("Siapakah") - 0.35,
  "S7": at("Santuy", 3) - 0.25, "final1": at("Santuy", 3), "vs2": at("VS"), "final1R": at("MacMinton", 2),
  "final2": at("BC", 4) + 0.2, "letsplay": at("Selamat", 1),
  "S8": round(vo_end + 0.75, 3),
}
T["outroLogo"] = T["S8"] + 0.3; T["outroText"] = T["S8"] + 0.9; T["info2"] = T["S8"] + 1.4
T["END"] = round(T["S8"] + 4.9, 2)
T = {k: (round(v, 3) if isinstance(v, float) else v) for k, v in T.items()}
T["CUTS"] = [T["S2"], T["S3"], T["B1"], T["B2"], T["S7"]]
json.dump(T, open(f"{P}/rm/src/timing.json", "w"), indent=1)
print(json.dumps(T))
