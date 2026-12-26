# Every cue in the jersey batch-4 promo (4 days left) comes from the voice-over word timestamps (scripts/words_vo.json).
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
T.update(four=at("Tinggal"), days=at("hari"), order=at("pesanan"), jersey=at("jersey"), batch=at("batch"), closed=at("ditutup"))
T.update(S2=at("Tahu") - 0.15, tahu=at("Tahu"), pakai=at("pakai"), sosial=at("sosial"), disc=at("diskon"), rm2=at("2", after=10), every=at("setiap"))
T.update(S3=at("Corak") - 0.15, design=at("Corak"), marble=at("marble"), ungu=at("ungu"), pink=at("pink"), bold=at("bold"), power=at("padu"), court=at("kot"))
T.update(S4=at("Nak") - 0.15, name=at("nama"), rm35=at("35"), atas=at("atas"), bawah=at("bawah"))
T.update(S5=at("Kalau") - 0.15, clean=at("clean"), tanpa=at("tanpa"), rm30=at("30"))
T.update(S6=at("Batch", after=25) - 0.15, miss=at("terlepas"), wait=at("tunggu"), lama=at("lama"), nextB=at("seterusnya"))
T.update(S7=at("Jangan") - 0.15, jangan=at("Jangan"), lastMin=at("last"), orderNow=at("Order"), url=at("santoybc"))
vo_end = W[-1][1] + OFF
T["S8"] = round(vo_end + 1.0, 3); T["outroLogo"] = round(T["S8"] + 0.3, 3); T["outroText"] = round(T["S8"] + 0.9, 3)
T["END"] = round(T["S8"] + 3.8, 2)
T = {k: (round(v, 3) if isinstance(v, float) else v) for k, v in T.items()}
T["CUTS"] = [T["S2"], T["S3"], T["S4"], T["S5"], T["S6"], T["S7"]]
json.dump(T, open(f"{P}/rm/src/timing.json", "w"), indent=1)
print(json.dumps(T))
