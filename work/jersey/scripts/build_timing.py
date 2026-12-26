# Every cue in the jersey batch-4 promo comes from the voice-over word timestamps (scripts/words_vo.json).
import json, os
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(f"{P}/scripts/words_vo.json"))
OFF = 0.3
def at(word, n=1, end=False, after=0):
    k = 0
    for a, b, t in W:
        if a >= after and t.strip(".,!?").lower().startswith(word.lower()):
            k += 1
            if k == n: return round((b if end else a) + OFF, 3)
    raise KeyError(word)
T = {"OFF": OFF, "BPM": 124, "S1": 0}
T.update(five=at("Lagi"), days=at("hari"), order=at("tempahan"), jersey=at("jesi"), batch=at("batch"), four=at("-4"), closed=at("ditutup"))
T.update(S2=at("Ini") - 0.15, last=at("terakhir"), official=at("rasmi"), santuyBC=at("Santoy", 2))
T.update(S3=at("Desain") - 0.15, design=at("Desain"), marble=at("marble"), ungu=at("ungu"), pink=at("pink"), power=at("power"))
T.update(S4=at("Nak") - 0.15, name=at("nama"), atas=at("atas"), bawah=at("bawah"), rm35=at("RM35"))
T.update(S5=at("Nak", 2) - 0.15, simple=at("simple"), tanpa=at("tanpa"), rm30=at("RM30"))
T.update(S6=at("Ramai") - 0.15, ramai=at("Ramai"), giliran=at("giliran"), anda=at("anda"))
T.update(S7=at("Jangan") - 0.15, jangan=at("Jangan"), orderNow=at("Order"), url=at("SantoyBC"))
vo_end = W[-1][1] + OFF
T["S8"] = round(vo_end + 1.0, 3); T["outroLogo"] = round(T["S8"] + 0.3, 3); T["outroText"] = round(T["S8"] + 0.9, 3)
T["END"] = round(T["S8"] + 3.8, 2)
T = {k: (round(v, 3) if isinstance(v, float) else v) for k, v in T.items()}
T["CUTS"] = [T["S2"], T["S3"], T["S4"], T["S5"], T["S6"], T["S7"]]
json.dump(T, open(f"{P}/rm/src/timing.json", "w"), indent=1)
print(json.dumps(T))
