# Bilingual subtitles (EN top, BM bottom) for the interview. The spoken line uses Encik Faisal's own words (lightly cleaned of
# stutters, names spelt correctly) on his word timings; the other line is the translation, each word anchored to the word it
# translates and the rest interpolated in reading order. One BM-spoken sentence (prob_ms) swaps roles: BM timed, EN anchored.
import json, re, os, difflib
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(f"{P}/scripts/vo_words.json"))
# merge whisper sub-tokens ("-penggiat", "'alaikum", "%", "-powered", "&D")
ww = []
for a, b, w, k, lang in W:
    if ww and ww[-1][3] == k and (re.match(r"^[-'%&]", w)):
        ww[-1] = [ww[-1][0], b, ww[-1][2] + w, k, lang]
    else: ww.append([a, b, w, k, lang])

# (spoken line, translation) per soundbite, in order; 2-6 words each.
U = {
 "hook": [("It is like living", "Ia macam tinggal"), ("in your own home.", "di rumah sendiri."), ("If you're a human being,", "Kalau kita manusia,"),
          ("you're living in your own home.", "kita tinggal di rumah sendiri."), ("If your house is dirty,", "Kalau rumah kita kotor,"),
          ("then you will get sick.", "kita akan jatuh sakit."), ("It's the same matter", "Perkara yang sama"), ("and problems for fishes.", "berlaku pada ikan.")],
 "intro": [("Assalamu'alaikum warahmatullahi wabarakatuh", "Assalamualaikum warahmatullahi wabarakatuh"), ("and a very good morning.", "dan selamat pagi."),
           ("My name is Faisal.", "Nama saya Faisal."), ("I'm the Group Managing Director", "Saya Pengarah Urusan Kumpulan"), ("of Pacton Technologies,", "Pacton Technologies,"),
           ("an AI and IoT company", "syarikat AI dan IoT"), ("that is enabling technology", "yang membawa teknologi"), ("for aquaculture farms.", "kepada farm aquaculture.")],
 "prob_ms": [("Beberapa masalah yang dihadapi", "Some of the problems faced"), ("oleh penggiat-penggiat akuakultur", "by aquaculture players"), ("di dalam Malaysia,", "in Malaysia,"),
             ("di mana ada tiga masalah", "where there are three problems"), ("yang paling nyata.", "that stand out the most.")],
 "prob_en": [("The main one is", "Yang paling utama ialah"), ("feed optimization", "pengoptimuman makanan"), ("and mortality rates,", "dan kadar kematian,"),
             ("and also automation", "dan juga automasi"), ("in terms of worker.", "dari segi pekerja.")],
 "water": [("Fish needs oxygen", "Ikan perlukan oksigen"), ("and a very very good environment", "dan persekitaran yang sangat baik"), ("for them to grow", "untuk membesar"),
           ("in order to reach to a certain size.", "sehingga mencapai saiz tertentu."), ("So the first thing", "Jadi perkara pertama"), ("that we need to take care of", "yang kita perlu jaga"),
           ("is the water quality management.", "ialah pengurusan kualiti air."), ("So in fish farming,", "Jadi dalam ternakan ikan,"), ("such as tilapia,", "seperti tilapia,"),
           ("we need to measure the pH level,", "kita perlu ukur tahap pH,"), ("ammonia level,", "tahap ammonia,"), ("and most importantly,", "dan paling penting,"),
           ("the dissolved oxygen level.", "tahap oksigen terlarut."), ("This is where we used to", "Di sinilah kita dulu"), ("put sensors into the water", "letak sensor dalam air"),
           ("to measure water quality.", "untuk ukur kualiti air."), ("But then it is very tough", "Tapi ia sangat sukar"), ("to be handled by technical people", "dikendalikan oleh orang teknikal"),
           ("and also the farm managers.", "dan juga pengurus farm."), ("Imagine foreign workers", "Bayangkan pekerja asing"), ("working in the farm,", "yang bekerja di farm,"),
           ("and they are not literate enough", "dan mereka kurang celik"), ("to understand technology,", "untuk faham teknologi,"), ("so that technology will fail.", "jadi teknologi itu akan gagal.")],
 "sol": [("With the end in mind,", "Dengan matlamat yang jelas,"), ("whereby we are trying", "kami cuba"), ("to solve a problem", "selesaikan masalah"), ("that is simple enough to be solved", "dengan cara yang cukup mudah"),
         ("and simple enough to be understood", "dan cukup mudah difahami"), ("by farmhands.", "oleh pekerja farm."), ("In this case,", "Dalam hal ini,"),
         ("it's measuring water quality", "iaitu mengukur kualiti air"), ("without managing and calibrating", "tanpa perlu urus dan kalibrasi"), ("and maintaining the hardware.", "serta selenggara perkakasan."),
         ("So because of that,", "Disebabkan itu,"), ("MPC has helped us", "MPC telah membantu kami"), ("to give us a stepping stone", "dengan memberi batu loncatan"),
         ("to increase our R&D capabilities,", "untuk tingkatkan keupayaan R&D kami,"), ("to improve our system", "untuk menambah baik sistem kami"), ("in order to measure water quality", "supaya dapat ukur kualiti air"),
         ("24 hours.", "24 jam.")],
 "built": [("So, MPC has enabled us", "Jadi, MPC membolehkan kami"), ("to build this system,", "membina sistem ini,"), ("which is called FishSpeak.", "yang dinamakan FishSpeak.")],
 "born": [("So this is why", "Inilah sebabnya"), ("FishSpeak was born,", "FishSpeak dilahirkan,"), ("and it has helped the farm", "dan ia telah membantu farm"),
          ("to achieve productivity", "mencapai produktiviti"), ("by reducing mortality", "dengan mengurangkan kematian"), ("from 17% to 1%", "daripada 17% kepada 1%"),
          ("because of automation", "hasil daripada automasi"), ("and real-time monitoring.", "dan pemantauan masa nyata.")],
 "tech": [("It involves IoT,", "Ia melibatkan IoT,"), ("solar-powered farm management,", "pengurusan farm berkuasa solar,"), ("and also auto-feeding machine.", "dan juga mesin auto-feeding."),
          ("So all of this system", "Jadi semua sistem ini"), ("is being calibrated and integrated", "dikalibrasi dan disepadukan"), ("into a software", "ke dalam satu perisian"),
          ("that can be seen", "yang boleh dilihat"), ("through just a tablet.", "hanya melalui tablet.")],
 "twin": [("So as you can see,", "Jadi seperti yang anda lihat,"), ("the whole farm has been enabled", "seluruh farm ini telah dijadikan"), ("into a digital twin,", "sebuah digital twin,"),
          ("whereby a farmer can manage their farm", "di mana farmer boleh urus farm mereka"), ("just by using tablets.", "hanya dengan tablet."), ("So everything is mobile enabled.", "Jadi semuanya boleh diakses di mobile.")],
 "wa": [("You can also control your farm", "Anda juga boleh kawal farm anda"), ("from here", "dari sini"), ("and also through your WhatsApp.", "dan juga melalui WhatsApp.")],
 "impact": [("This has been patented", "Ini telah dipatenkan"), ("because of MPC help.", "hasil bantuan MPC."), ("We have two patents registered.", "Kami ada dua paten berdaftar."),
            ("First is the computer vision", "Pertama, computer vision"), ("AI monitoring,", "untuk pemantauan AI,"), ("and also one more thing", "dan satu lagi"), ("is for the shrimp farms.", "untuk farm udang."),
            ("So because of MPC,", "Jadi, hasil sokongan MPC,"), ("this model has been replicated", "model ini telah diperluaskan"), ("towards around 90 to 100 farms", "ke sekitar 90 hingga 100 farm"),
            ("in Malaysia.", "di Malaysia."), ("And this year we have expanded", "Dan tahun ini kami berkembang"), ("to Indonesia, in Aceh,", "ke Indonesia, di Aceh,"), ("for shrimp farms.", "untuk farm udang."),
            ("So we have over 20 farms", "Kami ada lebih 20 farm"), ("over there", "di sana"), ("and across 420 ponds.", "merangkumi 420 kolam.")],
 "mpc": [("At the very beginning,", "Pada peringkat awal,"), ("MPC has supported us", "MPC telah menyokong kami"), ("to enable our own nanobubble system", "membangunkan sistem nanobubble kami sendiri"),
         ("and also an in-situ AI system", "dan juga sistem AI in-situ"), ("to measure water quality", "untuk mengukur kualiti air"), ("and for the farm improvement.", "dan menambah baik farm.")],
 "thanks": [("We are very much thankful", "Kami amat berterima kasih"), ("for the support.", "atas sokongan ini."), ("For your information,", "Untuk makluman,"),
            ("it was the first agency", "MPC ialah agensi pertama"), ("that has enabled the company", "yang membantu syarikat ini"), ("to achieve the milestones", "mencapai kejayaan"),
            ("that we have achieved so far.", "yang kami capai setakat ini.")],
 "close": [("So, Malaysian Productivity Corporation,", "Jadi, Perbadanan Produktiviti Malaysia,"), ("keyword there is productivity.", "kata kuncinya ialah produktiviti.")],
}
PAIRS = {  # spoken word -> translation words it anchors to (EN->BM, and BM->EN for prob_ms)
 "living": ["tinggal"], "home": ["rumah"], "human": ["manusia"], "house": ["rumah"], "dirty": ["kotor"], "sick": ["sakit"], "same": ["sama"], "fishes": ["ikan"],
 "morning": ["pagi"], "name": ["nama"], "director": ["pengarah"], "managing": ["urusan"], "company": ["syarikat"], "technology": ["teknologi"], "farms": ["farm"],
 "masalah": ["problems"], "dihadapi": ["faced"], "akuakultur": ["aquaculture"], "tiga": ["three"], "nyata": ["stand", "most"],
 "main": ["utama"], "feed": ["makanan"], "optimization": ["pengoptimuman"], "mortality": ["kematian"], "rates": ["kadar"], "automation": ["automasi"], "worker": ["pekerja"],
 "fish": ["ikan"], "oxygen": ["oksigen"], "environment": ["persekitaran"], "grow": ["membesar"], "size": ["saiz"], "first": ["pertama"], "water": ["air"],
 "quality": ["kualiti"], "management": ["pengurusan"], "farming": ["ternakan"], "measure": ["ukur", "mengukur"], "level": ["tahap"], "ammonia": ["ammonia"],
 "dissolved": ["terlarut"], "sensors": ["sensor"], "tough": ["sukar"], "handled": ["dikendalikan"], "technical": ["teknikal"], "managers": ["pengurus"],
 "imagine": ["bayangkan"], "workers": ["pekerja"], "farm": ["farm"], "literate": ["celik"], "understand": ["faham"], "fail": ["gagal"],
 "solve": ["selesaikan"], "problem": ["masalah"], "simple": ["mudah"], "understood": ["difahami"], "farmhands": ["pekerja"], "measuring": ["mengukur"],
 "calibrating": ["kalibrasi"], "maintaining": ["selenggara"], "hardware": ["perkakasan"], "helped": ["membantu"], "stepping": ["batu"], "stone": ["loncatan"],
 "increase": ["tingkatkan"], "capabilities": ["keupayaan"], "improve": ["menambah"], "system": ["sistem"], "hours": ["jam"], "enabled": ["membolehkan", "dijadikan"],
 "build": ["membina"], "called": ["dinamakan"], "born": ["dilahirkan"], "productivity": ["produktiviti"], "reducing": ["mengurangkan"], "monitoring": ["pemantauan", "pemantauan"],
 "involves": ["melibatkan"], "solarpowered": ["solar"], "machine": ["mesin"], "integrated": ["disepadukan"], "calibrated": ["dikalibrasi"], "software": ["perisian"],
 "seen": ["dilihat"], "tablet": ["tablet"], "tablets": ["tablet"], "whole": ["seluruh"], "manage": ["urus"], "control": ["kawal"], "patented": ["dipatenkan"],
 "patents": ["paten"], "registered": ["berdaftar"], "shrimp": ["udang"], "replicated": ["diperluaskan"], "expanded": ["berkembang"], "ponds": ["kolam"],
 "beginning": ["awal"], "supported": ["menyokong"], "thankful": ["berterima"], "support": ["sokongan"], "information": ["makluman"], "agency": ["agensi"],
 "milestones": ["kejayaan"], "achieved": ["capai"], "keyword": ["kata"], "corporation": ["perbadanan"], "malaysian": ["malaysia"],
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
    for i in range(len(tim)):   # words only in the clean line (none expected) get the gap after the previous word
        if tim[i] is None:
            prv = next((tim[j] for j in range(i - 1, -1, -1) if tim[j]), (vw[0][0], vw[0][0])); tim[i] = (prv[1], prv[1] + 0.15)
            print(f"  [{key}] extra word: {sw[i]}")
    k = 0
    for sp, tr in units:
        n = len(sp.split()); ws = [(tim[k + j][0], tim[k + j][1], sw[k + j]) for j in range(n)]; k += n
        out.append(dict(key=key, vo=vw[0][4], ws=ws, tr=tr))

def sync(ws, text, t_end):
    tw = text.split(); n = len(tw); used = set(); cand = []
    for i, b in enumerate(tw):
        for j, e in enumerate(ws):
            if j not in used and (nz(b) == nz(e[2]) or nz(b) in PAIRS.get(nz(e[2]), [])):
                used.add(j); cand.append((i, e[0])); break
    anchors = [(0, ws[0][0])]
    for i, tm in cand:
        if i == 0: continue
        if tm >= anchors[-1][1] + 0.12 * (i - anchors[-1][0]): anchors.append((i, tm))
    anchors.append((n, max(t_end, anchors[-1][1] + 0.12)))
    ts = [0.0] * n
    for (i0, a0), (i1, a1) in zip(anchors, anchors[1:]):
        for i in range(i0, i1): ts[i] = a0 + (a1 - a0) * (i - i0) / max(1, i1 - i0)
    return [{"t": round(x, 2), "w": w} for x, w in zip(ts, tw)]

caps = []
for i, c in enumerate(out):
    ws = c["ws"]; start = ws[0][0] - 0.05; end = ws[-1][1] + 0.35
    if i + 1 < len(out):   # hold the line through short pauses so subtitles don't flicker mid-sentence
        nxt = out[i + 1]["ws"][0][0] - 0.05
        end = nxt if (nxt - ws[-1][1] < 0.9 and out[i + 1]["key"] == c["key"]) else min(end, nxt)
    spoken = [{"t": round(a, 2), "w": w} for a, b, w in ws]; trans = sync(ws, c["tr"], ws[-1][1])
    en, bm = (spoken, trans) if c["vo"] == "en" else (trans, spoken)   # English always the top line
    caps.append({"start": round(start, 2), "end": round(end, 2), "en": en, "bm": bm})
open(f"{P}/remotion/src/captions.ts", "w").write(
    "// Generated by scripts/make_captions.py — EN top / BM bottom, word-synced to Encik Faisal's speech.\n"
    "export type W = { t: number; w: string };\nexport type Cap = { start: number; end: number; en: W[]; bm: W[] };\n"
    f"export const CAPTIONS: Cap[] = {json.dumps(caps, ensure_ascii=False)};\n")
print(len(caps), "captions")
for c in caps[:3] + caps[20:23]: print(c["start"], c["end"], " ".join(w["w"] for w in c["en"]), "|", " ".join(w["w"] for w in c["bm"]))
