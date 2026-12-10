# Every cue in the training promo comes from the voice-over word timestamps (scripts/words_vo.json).
import json, os
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(f"{P}/scripts/words_vo.json")); OFF = 0.35
def at(word, n=1, end=False):
    k = 0
    for a, b, t in W:
        if t.strip(".,!?").lower().startswith(word.lower()):
            k += 1
            if k == n: return round((b if end else a) + OFF, 3)
    raise KeyError(word)
T = {"OFF": OFF, "BPM": 120, "S1": 0}
T.update(levelUp=at("Nak"), yourGame=at("kemahiran"), session=at("anda") , sessionSay=at("Santoy"))
T.update(S2=at("bersama") - 0.2, coach=at("bersama"), reez=at("Reece"), loso=at("Lozo"))
T.update(S3=at("Sesi") - 0.25, details=at("Sesi"), day=at("hari"), date=at("17"), time=at("10"), timeEnd=at("12"),
         duration=at("malam", 2), venue=at("Dewan"), venue2=at("Taman"))
T.update(S4=at("Mantapkan") - 0.2, tech=at("Mantapkan"), foot=at("perbaiki") - 0.1, conf=at("tingkatkan", 2) - 0.25)
T["confMid"] = round((T["conf"] + at("gelanggang", end=True)) / 2 + 0.05, 3)
T.update(S5=at("Yuran") - 0.2, fee=at("Yuran"), rm20=at("RM20"), jersey=at("jersey"), rm25=at("RM25"), without=at("tanpa"))
T.update(S6=at("Setiap") - 0.2, every=at("Setiap"), plus1=at("satu", 1), coin=at("coin"))
T.update(S7=at("Jangan") - 0.2, join=at("Jangan"), book=at("Tempah"), url=at("SantoyBC"))
vo_end = W[-1][1] + OFF
T["S8"] = round(vo_end + 1.1, 3)
T["outroLogo"] = T["S8"] + 0.3; T["outroText"] = T["S8"] + 0.9
T["END"] = round(T["S8"] + 4.2, 2)
T = {k: (round(v, 3) if isinstance(v, float) else v) for k, v in T.items()}
T["CUTS"] = [T["S2"], T["S3"], T["S4"], T["S5"], T["S6"], T["S7"]]
json.dump(T, open(f"{P}/rm/src/timing.json", "w"), indent=1)
print(json.dumps(T))
