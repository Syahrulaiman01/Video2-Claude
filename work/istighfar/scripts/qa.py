import subprocess, numpy as np, sys
f=sys.argv[1]; W,H=216,384
raw=subprocess.run(["ffmpeg","-v","error","-i",f,"-vf",f"scale={W}:{H},format=gray","-f","rawvideo","-"],capture_output=True).stdout
v=np.frombuffer(raw,np.uint8).reshape(-1,H,W).astype(np.float32)
df=np.abs(np.diff(v,axis=0)).mean((1,2)); n=len(df)
print("frames",len(v))
for i in range(1,n-1):
    nb=max(df[i-1],df[i+1])
    if df[i]>2.2*nb and df[i]>1.2: print(f"POP {(i+1)/30:.2f}s d={df[i]:.2f} nb={nb:.2f}")
run=0
for i in range(n):
    if df[i]<0.02: run+=1
    else:
        if run>=12: print(f"STATIC {(i-run+1)/30:.2f}-{(i+1)/30:.2f}")
        run=0
