# Jersey batch 4 promo, 3 days left: no voice-over, so every cue sits on the music grid (124 BPM).
import json, os
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BPM = 124; B = 60 / BPM; BAR = 4 * B; OFF = 0.3          # first downbeat at OFF
def bt(n): return round(OFF + n * B, 3)                     # time of beat n (0-based)
T = {"OFF": OFF, "BPM": BPM, "S1": 0}
# S1 (beats 0-7): 3 DAYS LEFT
T.update(four=bt(0), days=bt(1), order=bt(3), jersey=bt(4), batch=bt(5.5), closed=bt(6.5))
# S2 (8-15): THE JERSEY / EVERYONE'S / WEARING + front jersey slam
T.update(S2=bt(8) - 0.12, w1=bt(8), w2=bt(9), w3=bt(10), hero=bt(11), tagline=bt(13))
# S3 (16-23): footage cuts on every 2 beats, LOOK GOOD. / PLAY BETTER.
T.update(S3=bt(16) - 0.12, look=bt(16.5), play=bt(20.5))
# S4 (24-31): YOUR NAME. YOUR JERSEY. design A/B, RM35
T.update(S4=bt(24) - 0.12, name=bt(24), atas=bt(26), bawah=bt(27), rm35=bt(28.5))
# S5 (32-37): KEEP IT CLEAN, design C, RM30
T.update(S5=bt(32) - 0.12, tanpa=bt(32.5), rm30=bt(34.5))
# S6 (38-43): WEAR IT TO SOCIAL, RM2 OFF EVERY SESSION
T.update(S6=bt(38) - 0.12, tahu=bt(38), pakai=bt(38.5), sosial=bt(39.5), disc=bt(40.5), rm2=bt(41), every=bt(42))
# S7 (44-53): 3 DAYS. THEN IT'S GONE. ORDER NOW santuybc.com
T.update(S7=bt(44) - 0.12, three=bt(44), gone=bt(45.5), orderNow=bt(48), url=bt(49.5))
T["S8"] = bt(54); T["outroLogo"] = round(T["S8"] + 0.3, 3); T["outroText"] = round(T["S8"] + 0.9, 3)
T["END"] = round(T["S8"] + 3.8, 2)
T = {k: (round(v, 3) if isinstance(v, float) else v) for k, v in T.items()}
T["CUTS"] = [T["S2"], T["S3"], T["S4"], T["S5"], T["S6"], T["S7"]]
json.dump(T, open(f"{P}/rm/src/timing.json", "w"), indent=1)
print(json.dumps(T))
