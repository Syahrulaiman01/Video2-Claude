# Jersey batch 4 promo, 3 days left: no voice-over, cut to the chorus of the Santuy song
# ("Santuy bising!", song 55.05-84 s). Every cue sits on the song's beat grid (librosa, ~132 BPM);
# the RM2 scene lands on the lyric "pakai jersey Santuy ... potong dua ringgit".
import json, os, numpy as np, librosa
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
y, sr = librosa.load(f"{P}/assets/song.wav", sr=22050, mono=True, offset=40, duration=60)
_, beats = librosa.beat.beat_track(y=y, sr=sr, units="time"); beats = beats + 40
SONG_IN = 55.05                                   # song time at video t=0 (chorus pickup on "Santuy")
i0 = int(np.argmin(np.abs(beats - 55.24)))        # first chorus downbeat
def bt(n):
    n0 = int(np.floor(n)); f = n - n0
    a = beats[i0 + n0]; b = beats[i0 + n0 + 1]
    return round(float(a + f * (b - a) - SONG_IN), 3)
T = {"SONG_IN": SONG_IN, "OFF": bt(0), "BPM": round(60 / float(np.median(np.diff(beats))), 1), "S1": 0}
T.update(four=bt(0), days=bt(1), order=bt(3), jersey=bt(4), batch=bt(5), closed=bt(6.5))                  # "Santuy bising! Kita main santai"
T.update(S2=bt(8) - 0.1, w1=bt(8), w2=bt(9), w3=bt(10), hero=bt(12), tagline=bt(13.5))                    # "Santuy bising! Kita enjoy ramai-ramai"
T.update(S3=bt(16) - 0.1, look=bt(16.5), play=bt(19))                                                    # "Pakai jersey Santuy dapat lagi jimat"
T.update(S6=bt(22) - 0.1, tahu=bt(22), pakai=bt(22.5), sosial=bt(24), disc=bt(27), rm2=bt(28.5), every=bt(30))  # "... sebab dapat potong dua ringgit"
T.update(S4=bt(34) - 0.1, name=bt(34), atas=bt(36.5), bawah=bt(38), rm35=bt(40))                        # "Santuy bising! Kita main tiap minggu"
T.update(S5=bt(44) - 0.1, tanpa=bt(44.5), rm30=bt(46.5))                                                 # "Santuy bising!"
T.update(S7=bt(50) - 0.1, three=bt(50), gone=bt(51.5), orderNow=bt(54), url=bt(55.5))                   # "Datang tak pernah jemu, habis game..."
T["S8"] = bt(60); T["outroLogo"] = round(T["S8"] + 0.3, 3); T["outroText"] = round(T["S8"] + 0.9, 3)
T["END"] = round(T["S8"] + 3.8, 2)
T = {k: (round(v, 3) if isinstance(v, float) else v) for k, v in T.items()}
T["BEATS"] = [bt(n) for n in range(0, 64)]
T["CUTS"] = [T["S2"], T["S3"], T["S6"], T["S4"], T["S5"], T["S7"]]
json.dump(T, open(f"{P}/rm/src/timing.json", "w"), indent=1)
print({k: v for k, v in T.items() if k != "BEATS"})
