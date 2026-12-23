"""python listen.py 12 40 ... : second, slower transcription of scenes that looked wrong the first time."""
import glob, os, subprocess, sys
import numpy as np
os.environ['HF_HUB_OFFLINE'] = '1'
from faster_whisper import WhisperModel
p = glob.glob(os.path.expanduser('~/.cache/huggingface/hub/models--mobiuslabsgmbh--faster-whisper-large-v3-turbo/snapshots/*'))[0]
m = WhisperModel(p, device='cpu', compute_type='int8', cpu_threads=4)
for i in sys.argv[1:]:
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'wav/s{int(i):02d}.wav', '-ar', '16000', '-ac', '1', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
    for s in m.transcribe(a, language='ar', beam_size=8, word_timestamps=True)[0]:
        print(i, ' '.join(f'{w.word.strip()}({w.probability:.2f})' for w in s.words))
