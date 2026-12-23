# FishSpeak · Cinematic Interview 16:9 (public version)
Public cut of the Pacton/MPC documentary (`../pacton_mpc`): every usable interview clip used (BTS false start dropped on request), every MPC/grant mention removed.
Shares raw footage, proxies and transcripts with `../pacton_mpc` via symlinks (raw/, proxy/, transcripts/ are local only).
Pipeline: scripts/edit.py -> scripts/shots.py -> scripts/crops.py -> scripts/make_captions.py -> scripts/gen_cues.py -> scripts/make_audio.py,
then storyboard stills (remotion/sb.mjs) and `npm run render` in remotion/.
