import json, numpy as np, soundfile as sf, torch, torchaudio
from torchaudio.compliance import kaldi
x, sr = sf.read("work/convs/fl-en2s-00.wav", dtype="float32")
x = x[16000:16000 + 96000]
w = torch.from_numpy(x * 32768).unsqueeze(0)
ref = kaldi.fbank(w, num_mel_bins=80, frame_length=25, frame_shift=10, dither=0.0, sample_frequency=16000, window_type="povey", energy_floor=0.0).numpy()
js = json.load(open("work/fbank-js.json"))
a = np.array(js["data"], dtype=np.float32).reshape(js["frames"], 80)
print("shapes", ref.shape, a.shape, "max abs diff", np.abs(ref - a).max(), "mean abs diff", np.abs(ref - a).mean())
