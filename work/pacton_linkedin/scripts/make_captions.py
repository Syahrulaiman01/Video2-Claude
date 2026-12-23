# Bilingual subtitles (EN top = his own words on his word timings; BM bottom = translation, word-synced). 2-6 word phrases.
import json, re, os, difflib
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(f"{P}/scripts/vo_words.json"))
ww = []
for a, b, w, k, lang in W:
    if ww and ww[-1][3] == k and re.match(r"^[-'%&]", w): ww[-1] = [ww[-1][0], b, ww[-1][2] + w, k, lang]
    else: ww.append([a, b, w, k, lang])
U = {
 "hook": [("If your house is dirty,", "Kalau rumah kita kotor,"), ("then you will get sick.", "kita akan jatuh sakit."), ("It's the same matter", "Perkara yang sama"), ("and problems for fishes.", "berlaku pada ikan.")],
 "intro": [("My name is Faisal.", "Nama saya Faisal."), ("I'm the Group Managing Director", "Saya Pengarah Urusan Kumpulan"), ("of Pacton Technologies,", "Pacton Technologies,"),
           ("an AI and IoT company", "syarikat AI dan IoT"), ("that is enabling technology", "yang membawa teknologi"), ("for aquaculture farms.", "kepada farm aquaculture.")],
 "ph": [("In fish farming,", "Dalam ternakan ikan,"), ("such as tilapia,", "seperti tilapia,"), ("we need to measure the pH level,", "kita perlu ukur tahap pH,"), ("ammonia level,", "tahap ammonia,"),
        ("and the most importantly", "dan yang paling penting"), ("is the dissolved oxygen level.", "ialah tahap oksigen terlarut.")],
 "fail": [("This is where we used to", "Di sinilah kita dulu"), ("put sensors into the water", "letak sensor dalam air"), ("to measure water quality.", "untuk ukur kualiti air."),
          ("But then it is very tough", "Tapi ia sangat sukar"), ("to be handled by technical people", "dikendalikan oleh orang teknikal"), ("and also the farm managers.", "dan juga pengurus farm."),
          ("Imagine foreign workers", "Bayangkan pekerja asing"), ("working in the farm,", "yang bekerja di farm,"), ("and they are not literate enough", "dan mereka kurang celik"),
          ("to understand technology,", "untuk faham teknologi,"), ("so that technology will fail.", "jadi teknologi itu akan gagal.")],
 "sol": [("With the end in mind,", "Dengan matlamat yang jelas,"), ("whereby we are trying", "kami cuba"), ("to solve a problem", "selesaikan masalah"), ("that is simple enough to be solved", "dengan cara yang cukup mudah"),
         ("and simple enough to be understood", "dan cukup mudah difahami"), ("by farmhands.", "oleh pekerja farm."), ("In this case,", "Dalam hal ini,"),
         ("it's measuring water quality", "iaitu mengukur kualiti air"), ("without managing and calibrating", "tanpa perlu urus dan kalibrasi"), ("and maintaining the hardware.", "serta selenggara perkakasan.")],
 "born": [("So this is why", "Inilah sebabnya"), ("FishSpeak was born,", "FishSpeak dilahirkan,"), ("and it has helped the farm", "dan ia telah membantu farm"),
          ("to achieve productivity", "mencapai produktiviti"), ("by reducing mortality", "dengan mengurangkan kematian"), ("from 17% to 1%", "daripada 17% kepada 1%"),
          ("because of automation", "hasil daripada automasi"), ("and real-time monitoring.", "dan pemantauan masa nyata.")],
 "tech": [("It involves IoT,", "Ia melibatkan IoT,"), ("solar-powered farm management,", "pengurusan farm berkuasa solar,"), ("and also auto-feeding machine.", "dan juga mesin auto-feeding.")],
 "twin": [("The whole farm has been enabled", "Seluruh farm ini telah dijadikan"), ("into a digital twin,", "sebuah digital twin,"),
          ("whereby a farmer can manage their farm", "di mana farmer boleh urus farm mereka"), ("just by using tablets.", "hanya dengan tablet.")],
 "wa": [("You can also control your farm", "Anda juga boleh kawal farm anda"), ("from here", "dari sini"), ("and also through your WhatsApp.", "dan juga melalui WhatsApp.")],
 "patents": [("We have two patents registered.", "Kami ada dua paten berdaftar."), ("First is the computer vision", "Pertama, computer vision"), ("AI monitoring,", "untuk pemantauan AI,"),
             ("and also one more thing", "dan satu lagi"), ("is for the shrimp farms.", "untuk farm udang.")],
 "scale": [("This model has been replicated", "Model ini telah diperluaskan"), ("towards around 90 to 100 farms", "ke sekitar 90 hingga 100 farm"), ("in Malaysia.", "di Malaysia."),
           ("And this year we have expanded", "Dan tahun ini kami berkembang"), ("to Indonesia, in Aceh,", "ke Indonesia, di Aceh,"), ("for shrimp farms.", "untuk farm udang."),
           ("So we have over 20 farms", "Kami ada lebih 20 farm"), ("over there", "di sana"), ("and across 420 ponds.", "merangkumi 420 kolam.")],
}
PAIRS = {
 "house": ["rumah"], "dirty": ["kotor"], "sick": ["sakit"], "same": ["sama"], "fishes": ["ikan"], "name": ["nama"], "director": ["pengarah"], "managing": ["urusan"],
 "company": ["syarikat"], "technology": ["teknologi"], "farms": ["farm"], "fish": ["ikan"], "farming": ["ternakan"], "measure": ["ukur", "mengukur"], "level": ["tahap"],
 "ammonia": ["ammonia"], "dissolved": ["terlarut"], "importantly": ["penting"], "sensors": ["sensor"], "water": ["air"], "quality": ["kualiti"], "tough": ["sukar"],
 "handled": ["dikendalikan"], "technical": ["teknikal"], "managers": ["pengurus"], "imagine": ["bayangkan"], "workers": ["pekerja"], "farm": ["farm"], "literate": ["celik"],
 "understand": ["faham"], "fail": ["gagal"], "solve": ["selesaikan"], "problem": ["masalah"], "simple": ["mudah"], "understood": ["difahami"], "farmhands": ["pekerja"],
 "measuring": ["mengukur"], "calibrating": ["kalibrasi"], "maintaining": ["selenggara"], "hardware": ["perkakasan"], "born": ["dilahirkan"], "helped": ["membantu"],
 "productivity": ["produktiviti"], "reducing": ["mengurangkan"], "mortality": ["kematian"], "automation": ["automasi"], "monitoring": ["pemantauan"], "involves": ["melibatkan"],
 "solarpowered": ["solar"], "machine": ["mesin"], "whole": ["seluruh"], "enabled": ["dijadikan"], "manage": ["urus"], "tablets": ["tablet"], "control": ["kawal"],
 "patents": ["paten"], "registered": ["berdaftar"], "shrimp": ["udang"], "replicated": ["diperluaskan"], "expanded": ["berkembang"], "ponds": ["kolam"], "year": ["tahun"],
}
nz = lambda x: re.sub(r"[^\w%]", "", x.lower())
out = []
for key, units in U.items():
    vw = [w for w in ww if w[3] == key]
    sw = " ".join(u[0] for u in units).split()
    sm = difflib.SequenceMatcher(None, [nz(x) for x in sw], [nz(x[2]) for x in vw], autojunk=False)
    tim = [None] * len(sw)
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == "equal":
            for k in range(i2 - i1): tim[i1 + k] = (vw[j1 + k][0], vw[j1 + k][1])
        elif op == "replace":
            a0, b0 = vw[j1][0], vw[j2 - 1][1]; n = i2 - i1
            print(f"  [{key}] map: {' '.join(x[2] for x in vw[j1:j2])} -> {' '.join(sw[i1:i2])}")
            for k in range(n): tim[i1 + k] = (a0 + (b0 - a0) * k / n, a0 + (b0 - a0) * (k + 1) / n)
        elif op == "delete": print(f"  [{key}] extra: {' '.join(sw[i1:i2])}")
    for i in range(len(tim)):
        if tim[i] is None:
            prv = next((tim[j] for j in range(i - 1, -1, -1) if tim[j]), (vw[0][0], vw[0][0])); tim[i] = (prv[1], prv[1] + 0.15)
    k = 0
    for sp, tr in units:
        n = len(sp.split()); out.append(dict(key=key, ws=[(tim[k + j][0], tim[k + j][1], sw[k + j]) for j in range(n)], tr=tr)); k += n
def sync(ws, text, t_end):
    tw = text.split(); n = len(tw); used = set(); cand = []
    for i, b in enumerate(tw):
        for j, e in enumerate(ws):
            if j not in used and (nz(b) == nz(e[2]) or nz(b) in PAIRS.get(nz(e[2]), [])): used.add(j); cand.append((i, e[0])); break
    anchors = [(0, ws[0][0])]
    for i, tm in cand:
        if i and tm >= anchors[-1][1] + 0.12 * (i - anchors[-1][0]): anchors.append((i, tm))
    anchors.append((n, max(t_end, anchors[-1][1] + 0.12)))
    ts = [0.0] * n
    for (i0, a0), (i1, a1) in zip(anchors, anchors[1:]):
        for i in range(i0, i1): ts[i] = a0 + (a1 - a0) * (i - i0) / max(1, i1 - i0)
    return [{"t": round(x, 2), "w": w} for x, w in zip(ts, tw)]
caps = []
for i, c in enumerate(out):
    ws = c["ws"]; start = ws[0][0] - 0.05; end = ws[-1][1] + 0.35
    if i + 1 < len(out):
        nxt = out[i + 1]["ws"][0][0] - 0.05
        end = nxt if (nxt - ws[-1][1] < 0.9 and out[i + 1]["key"] == c["key"]) else min(end, nxt)
    caps.append({"start": round(start, 2), "end": round(end, 2), "en": [{"t": round(a, 2), "w": w} for a, b, w in ws], "bm": sync(ws, c["tr"], ws[-1][1])})
open(f"{P}/remotion/src/captions.ts", "w").write(
    "// Generated by scripts/make_captions.py — EN top / BM bottom, word-synced.\n"
    "export type W = { t: number; w: string };\nexport type Cap = { start: number; end: number; en: W[]; bm: W[] };\n"
    f"export const CAPTIONS: Cap[] = {json.dumps(caps, ensure_ascii=False)};\n")
print(len(caps), "captions")
