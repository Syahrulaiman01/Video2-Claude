# Post-match timeline. VO is split twice: after "...mencatat kemenangan." (P1: winner photos + full results,
# instrumental) and after "...pertembungan kali ini." (P2: both-teams appreciation). Everything else is word-locked.
import json, os
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(f"{P}/scripts/words_vo.json"))
OFF = 0.5
SPLIT1, P1 = 24.90, 40.80   # raw VO second (inside the 24.74-25.08 silence), pause length
SPLIT2, P2 = 35.85, 5.00    # raw VO second (inside the 35.70-36.00 silence)
def f(raw): return round(OFF + raw + (P1 if raw >= SPLIT1 else 0) + (P2 if raw >= SPLIT2 else 0), 3)
def at(word, n=1):
    k = 0
    for a, b, t in W:
        if t.strip(".,!?").lower().startswith(word.lower()):
            k += 1
            if k == n: return f(a)
    raise KeyError(word)
T = {"OFF": OFF, "BPM": 120, "SPLIT1": SPLIT1, "P1": P1, "SPLIT2": SPLIT2, "P2": P2, "S1": 0,
     "tamat": at("Tamat"), "friendly": at("Friendly"), "ed": at("ke"), "recap": at("ke") + 0.5}
T["S2"] = at("Pertemuan") - 0.2
T.update(santuy=at("Santui", 2), mcm=at("Mac"), level=at("High"), clips=at("menyaksikan") - 0.1,
         eight=at("lapan"), aksi=at("aksi"))
T["S3"] = at("Kedua") - 0.2
T.update(fulltime=at("keputusan"), seri=at("seri"), scoreL=at("Empat"), scoreR=at("sama"), draw=at("sama") + 0.35)
T["S4"] = at("Tahniah") - 0.2
T.update(tahniah=at("Tahniah"), pairs=at("pasangan"), wins=at("kemenangan"))
PAUSE1 = OFF + SPLIT1; PAUSE2 = OFF + P1 + SPLIT2
T["PAUSE1"], T["PAUSE2"] = round(PAUSE1, 3), round(PAUSE2, 3)
T["S5"] = round(PAUSE1 + 1.2, 3); T["SLOT"] = 5.0
T["S6"] = round(T["S5"] + 4 * T["SLOT"], 3)
T["MD"] = round(T["S6"] + 1.8, 3); T["XD"] = round(T["MD"] + 7.0, 3); T["WD"] = round(T["XD"] + 4.8, 3)
T["S7"] = at("Syabas") - 0.4
T.update(syabas=at("Syabas"), games=at("persembahan"), spirit=at("semangat", 2))
T["S8"] = at("Terima") - 0.15
T.update(thanks=at("Terima"), mcm2=at("Mac", 2), both=round(PAUSE2 + 0.45, 3))
T["S9"] = at("Jumpa") - 0.2
T.update(jumpa=at("Jumpa"), next=at("Santui", 3), fm=at("Friendly", 2))
T["S10"] = round(W[-1][1] + OFF + P1 + P2 + 0.8, 3)
T["outroLogo"] = round(T["S10"] + 0.3, 3); T["outroText"] = round(T["S10"] + 0.9, 3)
T["END"] = round(T["S10"] + 4.8, 2)
T["CUTS"] = [T["S2"], T["clips"], T["S3"], T["S4"], T["S5"], T["S6"], T["S7"], T["S8"], T["S9"]]
T = {k: (round(v, 3) if isinstance(v, float) else v) for k, v in T.items()}
T["CUTS"] = [round(c, 3) for c in T["CUTS"]]
json.dump(T, open(f"{P}/rm/src/timing.json", "w"), indent=1)
print(json.dumps(T))
